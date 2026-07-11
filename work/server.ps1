$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$listener = [Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback, 4173)
$listener.Start()
$types = @{ '.html'='text/html; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.js'='application/javascript; charset=utf-8'; '.jpg'='image/jpeg'; '.png'='image/png'; '.mp3'='audio/mpeg' }
try {
  while ($true) {
    $client = $listener.AcceptTcpClient()
    $stream = $client.GetStream()
    $reader = [IO.StreamReader]::new($stream, [Text.Encoding]::ASCII, $false, 1024, $true)
    $line = $reader.ReadLine()
    while ($reader.ReadLine()) { }
    $relative = if ($line -match '^GET\s+([^\s?]+)') { [Uri]::UnescapeDataString($Matches[1]).TrimStart('/') } else { '' }
    if ([string]::IsNullOrWhiteSpace($relative)) { $relative = 'index.html' }
    $path = [IO.Path]::GetFullPath((Join-Path $root $relative))
    if ($path.StartsWith($root) -and (Test-Path -LiteralPath $path -PathType Leaf)) {
      $body = [IO.File]::ReadAllBytes($path)
      $ext = [IO.Path]::GetExtension($path).ToLowerInvariant()
      $type = if ($types.ContainsKey($ext)) { $types[$ext] } else { 'application/octet-stream' }
      $header = "HTTP/1.1 200 OK`r`nContent-Type: $type`r`nContent-Length: $($body.Length)`r`nConnection: close`r`n`r`n"
    } else {
      $body = [Text.Encoding]::UTF8.GetBytes('Not Found')
      $header = "HTTP/1.1 404 Not Found`r`nContent-Length: $($body.Length)`r`nConnection: close`r`n`r`n"
    }
    $head = [Text.Encoding]::ASCII.GetBytes($header)
    $stream.Write($head, 0, $head.Length)
    $stream.Write($body, 0, $body.Length)
    $stream.Dispose(); $client.Dispose()
  }
} finally { $listener.Stop() }
