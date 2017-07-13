$outputFilePath = "{0}\processID.txt" -f $pwd
cd "..\..\..\..\XPlatform\2017.1\Source\Excel.JS\UnitTests\bin\scripts\UnitTestResources"
npm install npm

$process = Start-Process -FilePath "node" -ArgumentList "_nodeServer.js" -PassThru 
#store the process ID to be able to later stop that exact process from another script
Set-Content -Path $outputFilePath -Value $process.Id
