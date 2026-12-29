param(
 [string]$Java = "java",
 [string]$DatabaseHost = "localhost",
 [int]$DatabasePort = 13306,
 [string]$DatabaseUser = "root",
 [string]$DatabasePassword = "labpassword",
 [int]$HoldSeconds = 0
)
$ErrorActionPreference = "Stop"
$root = Split-Path $PSScriptRoot -Parent
$logDir = Join-Path $root "artifacts/live-demo"
New-Item -ItemType Directory -Force $logDir | Out-Null
$processes = @{}
$results = [Collections.Generic.List[string]]::new()
$old = @{}
foreach ($key in @("DB_URL","DB_USER","DB_PASSWORD","EUREKA_ENABLED","LAB_EVENTS")) {
 $old[$key] = [Environment]::GetEnvironmentVariable($key, "Process")
}
function Start-LabService($name, $port, $database, $events) {
 $jar = Join-Path $root "backend/$name/target/$name-1.0.0.jar"
 if (!(Test-Path -LiteralPath $jar)) {throw "Package $name first: mvn package -DskipTests"}
 $env:DB_URL = if ($database) {"jdbc:mysql://${DatabaseHost}:${DatabasePort}/$database"} else {""}
 $env:DB_USER = $DatabaseUser
 $env:DB_PASSWORD = $DatabasePassword
 $env:EUREKA_ENABLED = "true"
 $env:LAB_EVENTS = if ($events) {"true"} else {"false"}
 $argsList = @("-jar", "`"$jar`"", "--server.port=$port",
  "--eureka.client.service-url.defaultZone=http://localhost:18761/eureka/",
  "--eureka.client.registry-fetch-interval-seconds=5",
  "--spring.cloud.openfeign.client.config.default.connectTimeout=2000",
  "--spring.cloud.openfeign.client.config.default.readTimeout=3000")
 $script:processes[$name] = Start-Process -FilePath $Java -ArgumentList $argsList -WindowStyle Hidden -PassThru `
  -RedirectStandardOutput (Join-Path $logDir "$name.out.log") -RedirectStandardError (Join-Path $logDir "$name.err.log")
}
function Wait-Response($url, $predicate, $seconds=120) {
 $deadline = (Get-Date).AddSeconds($seconds)
 do {
  try {
   $response = Invoke-RestMethod -Uri $url -Headers @{Accept="application/json"} -TimeoutSec 5
   if (& $predicate $response) {return $response}
  } catch {}
  Start-Sleep -Seconds 2
 } while ((Get-Date) -lt $deadline)
 throw "Timed out waiting for $url; inspect artifacts/live-demo logs"
}
function Check($condition, $description) {
 if (!$condition) {throw "Failed: $description"}
 $results.Add("PASS $description")
}
try {
 Start-LabService "eureka-server" 18761 "" $false
 Wait-Response "http://localhost:18761/eureka/apps" {param($r) $null -ne $r.applications} | Out-Null
 Start-LabService "student-service" 18081 "studentdb" $true
 Start-LabService "course-service" 18082 "coursedb" $false
 Start-LabService "marks-service" 18083 "marksdb" $true
 Start-LabService "api-gateway" 18080 "" $false
 Wait-Response "http://localhost:18081/students" {param($r) $true} | Out-Null
 Wait-Response "http://localhost:18080/api/courses" {param($r) $true} | Out-Null
 Wait-Response "http://localhost:18080/api/marks" {param($r) $true} | Out-Null
 Wait-Response "http://localhost:18080/api/students" {param($r) $true} | Out-Null
 $suffix = [guid]::NewGuid().ToString("N").Substring(0,12)
 $student = @{studentName="Demo Student";department="IT";email="demo-$suffix@example.com";marks=85} | ConvertTo-Json
 $created = Invoke-RestMethod "http://localhost:18080/api/students" -Method Post -ContentType "application/json" -Body $student
 Check ($created.studentId -gt 0) "Student created through gateway and persisted to MySQL"
 $id = $created.studentId
 $direct = Invoke-RestMethod "http://localhost:18081/students/$id"
 Check ($direct.email -eq $created.email) "Direct and gateway student responses match"
 $course = Invoke-RestMethod "http://localhost:18080/api/courses" -Method Post -ContentType "application/json" -Body (@{title="Demo Java $suffix"} | ConvertTo-Json)
 Check ($course.id -gt 0) "Course created through gateway"
 Wait-Response "http://localhost:18083/notifications" {param($rows) @($rows | Where-Object {$_.studentId -eq $id}).Count -gt 0} | Out-Null
 $results.Add("PASS Kafka registration event created a notification")
 $marks = Invoke-RestMethod "http://localhost:18083/marks"
 Check (@($marks | Where-Object {$_.studentId -eq $id}).Count -gt 0) "Kafka consumer created a marks record"
 $lookup = Invoke-RestMethod "http://localhost:18081/students/courses"
 Check (@($lookup | Where-Object {$_.title -eq $course.title}).Count -gt 0) "Feign retrieved the course"
 Stop-Process -Id $processes["course-service"].Id
 $fallback = Invoke-RestMethod "http://localhost:18081/students/courses" -TimeoutSec 30
 Check (@($fallback | Where-Object {$_.message -eq "Course service unavailable"}).Count -gt 0) "Circuit breaker returned fallback after course shutdown"
 Invoke-RestMethod "http://localhost:18081/students/courses" -TimeoutSec 30 | Out-Null
 $state = Invoke-RestMethod "http://localhost:18081/students/courses/state"
 Check ($state.state -eq "OPEN") "Circuit breaker entered OPEN state"
 Start-LabService "course-service" 18082 "coursedb" $false
 Wait-Response "http://localhost:18082/courses" {param($r) $true} | Out-Null
 Start-Sleep -Seconds 12
 Wait-Response "http://localhost:18081/students/courses" {param($rows) @($rows | Where-Object {$_.title -eq $course.title}).Count -gt 0} | Out-Null
 Invoke-RestMethod "http://localhost:18081/students/courses" | Out-Null
 $state = Invoke-RestMethod "http://localhost:18081/students/courses/state"
 Check ($state.state -eq "CLOSED") "Circuit breaker returned to CLOSED state"
 $results.Add("PASS Circuit breaker recovered after course restart")
 $results.Add("Demo student ID: $id; course ID: $($course.id)")
 if ($HoldSeconds -gt 0) {
  Write-Output "Services remain available on ports 18080, 18081, 18082, 18083 and 18761 for $HoldSeconds seconds."
  Start-Sleep -Seconds $HoldSeconds
 }
} catch {
 $results.Add("FAIL $($_.Exception.Message)")
 throw
} finally {
 foreach ($p in $processes.Values) {
  if ($p -and !$p.HasExited) {Stop-Process -Id $p.Id -ErrorAction SilentlyContinue}
 }
 foreach ($key in $old.Keys) {[Environment]::SetEnvironmentVariable($key,$old[$key],"Process")}
 $results | Set-Content -Encoding UTF8 (Join-Path $logDir "results.txt")
 $results | Write-Output
}
