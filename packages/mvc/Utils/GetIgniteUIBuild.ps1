$organization = "Infragistics"
$project = "NetAdvantage"
$token= $env:SYSTEM_ACCESSTOKEN

$base64Pat = [System.Convert]::ToBase64String([System.Text.Encoding]::ASCII.GetBytes(":$token"))
$pipelineId = $args[0].ToString()
$baseUrl = "https://dev.azure.com/$organization/$project/_apis/build/builds"
$queryParams = "?definitions=$pipelineId&resultFilter=succeeded&api-version=7.0&\$top=1"
$url = "$baseUrl$queryParams"
$header = @{Authorization = ("Basic {0}" -f $base64Pat)}

[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls -bor [Net.SecurityProtocolType]::Tls11 -bor [Net.SecurityProtocolType]::Tls12

$response = Invoke-RestMethod -Uri $url -Method Get -ContentType application/json -Headers $header
$latestBuildNumber = $response.value[0].buildNumber

Write-Host "target ignite ui build: $latestBuildNumber"
Write-Host "##vso[task.setvariable variable=IgniteUIBuild]$latestBuildNumber"
