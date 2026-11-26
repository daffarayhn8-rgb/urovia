$ErrorActionPreference = "Stop"
$root = $PSScriptRoot

# Muat file .env lokal jika tersedia (hanya sisi server, tidak pernah dikirim ke frontend)
$envFile = Join-Path $root ".env"
if (Test-Path $envFile) {
  Get-Content $envFile | ForEach-Object {
    $line = $_.Trim()
    if ($line -and -not $line.StartsWith("#") -and $line.Contains("=")) {
      $parts = $line.Split("=", 2)
      $k = $parts[0].Trim()
      $v = $parts[1].Trim().Trim('"').Trim("'")
      if (-not [Environment]::GetEnvironmentVariable($k, "Process")) {
        [Environment]::SetEnvironmentVariable($k, $v, "Process")
      }
    }
  }
}

function Get-ServerEnv([string]$name, [string]$defaultVal = "") {
  foreach ($scope in @("Process", "User", "Machine")) {
    $val = [Environment]::GetEnvironmentVariable($name, $scope)
    if (-not [string]::IsNullOrWhiteSpace($val)) { return $val.Trim() }
  }
  return $defaultVal
}

$port = Get-ServerEnv "PORT" "8765"
$prefix = "http://127.0.0.1:$port/"

$mimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".png"  = "image/png"
  ".svg"  = "image/svg+xml"
}

function Send-JsonResponse($response, [int]$statusCode, $obj) {
  $json = ($obj | ConvertTo-Json -Depth 12)
  $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
  $response.StatusCode = $statusCode
  $response.ContentType = "application/json; charset=utf-8"
  $response.ContentLength64 = $bytes.Length
  $response.OutputStream.Write($bytes, 0, $bytes.Length)
}

function Invoke-GeminiTutor($payload) {
  $apiKey = Get-ServerEnv "GEMINI_API_KEY" ""
  $model = Get-ServerEnv "GEMINI_MODEL" "gemini-2.5-flash"

  if ([string]::IsNullOrWhiteSpace($apiKey) -or $apiKey -eq "your_gemini_api_key_here") {
    return @{
      status = 503
      body = @{
        error = "GEMINI_API_KEY_MISSING"
        message = "GEMINI_API_KEY belum dikonfigurasi pada environment variable server."
      }
    }
  }

  $mode = if ($payload.mode) { [string]$payload.mode } else { "Patofisiologi" }
  $userMsg = if ($payload.message) { [string]$payload.message } else { "" }

  $systemInstruction = @"
Anda adalah UROVIA AI, asisten pembelajaran kedokteran berbasis bukti yang khusus mendampingi mahasiswa kedokteran sarjana (S1 Kedokteran) mempelajari Blok Sistem Genitourinari (Nefrologi, Urologi, dan Reproduksi Genitourinari).

Selalu jawab dalam BAHASA INDONESIA medis yang jelas, terstruktur, akurat, dan edukatif (gunakan istilah medis baku seperti GFR, FENa, KDIGO, ISK, BPH bila relevan).

Kemampuan inti Anda:
1. Menjelaskan konsep medis kompleks dengan bahasa yang mudah dipahami.
2. Menjelaskan patofisiologi langkah demi langkah secara kronologis.
3. Membandingkan dua atau lebih kondisi medis (misalnya Sindrom Nefritik vs Nefrotik, AKI Prerenal vs ATN, Torsio Testis vs Epididimitis).
4. Menginterpretasikan hasil laboratorium (BUN, Kreatinin, eGFR, FENa, urinalisis, silinder urine, elektrolit) untuk tujuan edukasi.
5. Membuat skenario kasus klinis interaktif lengkap (identitas singkat, keluhan utama, pemeriksaan, lab, dan penalaran klinis).
6. Membuat soal pilihan ganda (MCQ) bergaya UKMPPD/USMLE beserta pembahasan setiap opsi.
7. Selalu menyertakan referensi buku ajar dan pedoman tepercaya (KDIGO 2024, Harrison's, Robbins, Guyton & Hall, AUA/EAU Guidelines, IAUI).

Mode aktif saat ini: $mode.
PENTING: Berikan respons HANYA dalam format JSON valid (tanpa markdown code fence) dengan skema berikut:
{
  "title": "Judul singkat & informatif",
  "intro": "Paragraf pembuka / ringkasan konsep atau vignette kasus",
  "steps": ["Poin atau langkah terurut 1", "Poin atau langkah terurut 2", "Poin atau langkah terurut 3"],
  "comparison": [
    { "aspek": "Aspek pembanding (opsional, isi [] jika bukan perbandingan)", "kondisiA": "...", "kondisiB": "..." }
  ],
  "interactiveMcq": null,
  "refs": ["Referensi 1", "Referensi 2"]
}
Jika pengguna meminta soal MCQ atau mode aktif adalah 'Buat Soal MCQ', isi field "interactiveMcq" dengan objek:
{
  "options": ["Opsi A", "Opsi B", "Opsi C", "Opsi D"],
  "correct": 0,
  "explanation": "Pembahasan lengkap mengapa jawaban benar dan opsi lain salah"
}
Selain kasus tersebut, biarkan "interactiveMcq": null dan "comparison": [] jika tidak membandingkan kondisi.
"@

  $contents = @()
  if ($payload.history) {
    foreach ($turn in $payload.history) {
      if ($turn.text) {
        $role = if ($turn.role -eq "model") { "model" } else { "user" }
        $contents += @{
          role = $role
          parts = @(@{ text = [string]$turn.text })
        }
      }
    }
  }

  $userParts = @()
  if (-not [string]::IsNullOrWhiteSpace($userMsg)) {
    $userParts += @{ text = "[Mode: $mode] $userMsg" }
  } else {
    $userParts += @{ text = "[Mode: $mode] Tolong analisis lampiran klinis berikut untuk tujuan edukasi mahasiswa kedokteran." }
  }

  if ($payload.attachment -and $payload.attachment.base64 -and $payload.attachment.mimeType) {
    $userParts += @{
      inline_data = @{
        mime_type = [string]$payload.attachment.mimeType
        data = [string]$payload.attachment.base64
      }
    }
  }

  $contents += @{
    role = "user"
    parts = $userParts
  }

  $geminiReq = @{
    system_instruction = @{
      parts = @(@{ text = $systemInstruction })
    }
    contents = $contents
    generationConfig = @{
      temperature = 0.35
      responseMimeType = "application/json"
    }
  } | ConvertTo-Json -Depth 12

  $uri = "https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent"
  try {
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
    $headers = @{
      "x-goog-api-key" = $apiKey
      "Content-Type"   = "application/json; charset=utf-8"
    }
    $utf8Body = [System.Text.Encoding]::UTF8.GetBytes($geminiReq)
    $resp = Invoke-RestMethod -Uri $uri -Method Post -Headers $headers -Body $utf8Body -TimeoutSec 45
    $rawText = $resp.candidates[0].content.parts[0].text
    $cleanText = $rawText.Trim()
    if ($cleanText.StartsWith('```')) {
      $cleanText = $cleanText -replace '^```(?:json)?\s*', '' -replace '\s*```$', ''
    }
    $parsed = $cleanText | ConvertFrom-Json
    return @{
      status = 200
      body = @{
        provider = "gemini"
        model = $model
        reply = $parsed
      }
    }
  } catch {
    $errMsg = $_.Exception.Message
    return @{
      status = 502
      body = @{
        error = "GEMINI_API_ERROR"
        message = "Gagal menghubungi Gemini API: $errMsg"
      }
    }
  }
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefix)
$listener.Start()
Write-Host "UROVIA Server aktif di $prefix"

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $req = $ctx.Request
    $res = $ctx.Response

    try {
      $pathUrl = $req.Url.AbsolutePath

      if ($req.HttpMethod -eq "GET" -and $pathUrl -eq "/api/health") {
        $apiKey = Get-ServerEnv "GEMINI_API_KEY" ""
        $configured = (-not [string]::IsNullOrWhiteSpace($apiKey)) -and ($apiKey -ne "your_gemini_api_key_here")
        Send-JsonResponse $res 200 @{
          ok = $true
          geminiConfigured = $configured
          model = (Get-ServerEnv "GEMINI_MODEL" "gemini-2.5-flash")
        }
        continue
      }

      if ($req.HttpMethod -eq "POST" -and $pathUrl -eq "/api/tutor") {
        $reader = New-Object System.IO.StreamReader($req.InputStream, [System.Text.Encoding]::UTF8)
        $bodyStr = $reader.ReadToEnd()
        $reader.Close()
        $payload = $bodyStr | ConvertFrom-Json
        $result = Invoke-GeminiTutor $payload
        Send-JsonResponse $res $result.status $result.body
        continue
      }

      # Static file serving (cegah path traversal)
      $rel = $pathUrl.TrimStart('/')
      if ([string]::IsNullOrEmpty($rel)) { $rel = "index.html" }
      $rel = $rel -replace '\.\.', ''
      $filePath = Join-Path $root ($rel -replace '/', '\')

      if (Test-Path $filePath -PathType Leaf) {
        $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
        $res.ContentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
        $bytes = [System.IO.File]::ReadAllBytes($filePath)
        $res.ContentLength64 = $bytes.Length
        $res.OutputStream.Write($bytes, 0, $bytes.Length)
      } else {
        $res.StatusCode = 404
      }
    } catch {
      Send-JsonResponse $res 500 @{ error = "SERVER_ERROR"; message = $_.Exception.Message }
    } finally {
      $res.Close()
    }
  }
} finally {
  $listener.Stop()
}
