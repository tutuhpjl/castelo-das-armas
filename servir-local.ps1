$ErrorActionPreference = 'Stop'
$raiz = Split-Path -Parent $MyInvocation.MyCommand.Path
$porta = 8787
$prefixo = "http://localhost:$porta/"

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefixo)
$listener.Start()
Write-Host "Servidor local iniciado em $prefixo"

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $reqPath = $ctx.Request.Url.AbsolutePath.TrimStart('/')
    if ([string]::IsNullOrWhiteSpace($reqPath)) {
      $reqPath = 'apresentacao.html'
    }

    $caminho = Join-Path $raiz $reqPath
    if (-not (Test-Path $caminho)) {
      $caminhoPublic = Join-Path (Join-Path $raiz 'public') $reqPath
      if (Test-Path $caminhoPublic) {
        $caminho = $caminhoPublic
      }
    }

    if ((Test-Path $caminho) -and -not (Get-Item $caminho).PSIsContainer) {
      $bytes = [System.IO.File]::ReadAllBytes($caminho)
      $ext = [System.IO.Path]::GetExtension($caminho).ToLowerInvariant()
      $mime = switch ($ext) {
        '.html' { 'text/html; charset=utf-8' }
        '.svg'  { 'image/svg+xml; charset=utf-8' }
        '.jpg'  { 'image/jpeg' }
        '.jpeg' { 'image/jpeg' }
        '.png'  { 'image/png' }
        '.webp' { 'image/webp' }
        '.js'   { 'application/javascript; charset=utf-8' }
        '.css'  { 'text/css; charset=utf-8' }
        '.json' { 'application/json; charset=utf-8' }
        default { 'application/octet-stream' }
      }
      $ctx.Response.StatusCode = 200
      $ctx.Response.ContentType = $mime
      $ctx.Response.ContentLength64 = $bytes.Length
      $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      $ctx.Response.StatusCode = 404
      $msg = [System.Text.Encoding]::UTF8.GetBytes('Arquivo nao encontrado')
      $ctx.Response.OutputStream.Write($msg, 0, $msg.Length)
    }
    $ctx.Response.OutputStream.Close()
  }
} finally {
  $listener.Stop()
}
