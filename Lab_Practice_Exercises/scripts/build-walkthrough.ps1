param([string]$Ffmpeg = "ffmpeg")
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing
$root = Split-Path $PSScriptRoot -Parent
$frames = Join-Path $root "artifacts/walkthrough-frames"
New-Item -ItemType Directory -Force $frames | Out-Null
$shots = Join-Path $root "documentation/screenshots"
$slides = @(
 @{Title="Student Management"; Caption="A silent walkthrough of the local capstone demonstration."; Image=""},
 @{Title="Service discovery"; Caption="Eureka registered the gateway, student, course and marks services."; Image="eureka.jpg"},
 @{Title="REST registration"; Caption="Swagger submitted a student record. The API returned HTTP 201."; Image="swagger-post.jpg"},
 @{Title="React dashboard"; Caption="The React page loaded student records from the running Spring service."; Image="react-dashboard.jpg"},
 @{Title="Angular dashboard"; Caption="The Material table displayed the same MySQL-backed records."; Image="angular-dashboard.jpg"},
 @{Title="Integration results"; Caption="The live script verified gateway routing, MySQL persistence, Kafka notifications, Feign lookup and circuit-breaker recovery."; Image=""}
)
$bg = [Drawing.Color]::FromArgb(20,38,57)
$white = [Drawing.SolidBrush]::new([Drawing.Color]::White)
$muted = [Drawing.SolidBrush]::new([Drawing.Color]::FromArgb(200,219,235))
$accent = [Drawing.SolidBrush]::new([Drawing.Color]::FromArgb(85,181,206))
$titleFont = [Drawing.Font]::new("Segoe UI",32,[Drawing.FontStyle]::Bold)
$bodyFont = [Drawing.Font]::new("Segoe UI",19)
$smallFont = [Drawing.Font]::new("Segoe UI",12)
try {
 for ($i=0;$i -lt $slides.Count;$i++) {
  $slide=$slides[$i]
  $bitmap=[Drawing.Bitmap]::new(1280,720)
  $g=[Drawing.Graphics]::FromImage($bitmap)
  try {
   $g.Clear($bg)
   $g.SmoothingMode=[Drawing.Drawing2D.SmoothingMode]::AntiAlias
   $g.TextRenderingHint=[Drawing.Text.TextRenderingHint]::AntiAliasGridFit
   $g.FillRectangle($accent,32,30,7,48)
   $g.DrawString($slide.Title,$titleFont,$white,55,23)
   if ($slide.Image) {
    $photo=[Drawing.Image]::FromFile((Join-Path $shots $slide.Image))
    try {
     $scale=[Math]::Min(1190.0/$photo.Width,520.0/$photo.Height)
     $w=[int]($photo.Width*$scale);$h=[int]($photo.Height*$scale)
     $g.DrawImage($photo,[int]((1280-$w)/2),90,$w,$h)
    } finally {$photo.Dispose()}
    $g.DrawString($slide.Caption,$bodyFont,$muted,[Drawing.RectangleF]::new(45,622,1190,60))
   } else {
    $g.DrawString($slide.Caption,$bodyFont,$muted,[Drawing.RectangleF]::new(55,180,1160,160))
    $lines=if ($i -eq 0) {
     @("Spring Boot  |  React  |  Angular","MySQL  |  Kafka  |  Eureka  |  Gateway","Screenshots and results from the local demonstration")
    } else {
     @("PASS  Student created through gateway and read directly","PASS  Kafka created a marks record and notification","PASS  Course lookup failed over and recovered","See artifacts/live-demo/results.txt for the full result")
    }
    $y=335
    foreach($line in $lines){$g.DrawString($line,$bodyFont,$white,55,$y);$y+=55}
   }
   $g.DrawString(("Student Management Lab    |    {0} / {1}" -f ($i+1),$slides.Count),$smallFont,$muted,45,690)
   $bitmap.Save((Join-Path $frames ("frame-{0:D2}.png" -f $i)),[Drawing.Imaging.ImageFormat]::Png)
  } finally {$g.Dispose();$bitmap.Dispose()}
 }
 $list=Join-Path $frames "frames.txt"
 $lines=[Collections.Generic.List[string]]::new()
 for($i=0;$i -lt $slides.Count;$i++){
  $name="frame-{0:D2}.png" -f $i
  $framePath=(Join-Path $frames $name).Replace("\","/")
  $lines.Add("file '$framePath'");$lines.Add("duration 7")
 }
 $lastPath=(Join-Path $frames ("frame-{0:D2}.png" -f ($slides.Count-1))).Replace("\","/")
 $lines.Add("file '$lastPath'")
 [IO.File]::WriteAllLines($list,$lines,[Text.UTF8Encoding]::new($false))
 $output=Join-Path $root "documentation/capstone-walkthrough.mp4"
 & $Ffmpeg -y -f concat -safe 0 -i $list -vf "fps=25,format=yuv420p" -c:v libx264 -preset fast -crf 23 -movflags +faststart $output
 if($LASTEXITCODE -ne 0){throw "FFmpeg failed"}
 Write-Output "Created $output"
} finally {
 $white.Dispose();$muted.Dispose();$accent.Dispose();$titleFont.Dispose();$bodyFont.Dispose();$smallFont.Dispose()
}
