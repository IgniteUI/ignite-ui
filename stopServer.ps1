if(Test-Path "processID.txt")
{
	$processID = Get-Content "processID.txt"
	Stop-Process -Id $processID
}