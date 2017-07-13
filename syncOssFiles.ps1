#########################################
####### The script goes through(recursively) all files and sub-folders(specified in variable $ossFolder) and creates a hard link pointing to the target folder(Source\ClientUI for the current branch) and creates sub-folder if not exists(in target folder)
####### To run this script you should configure variable $ossFolder with the path to your local OSS folder.
####### This powershell script accepts one argument(optional). Possible values for the argument are "log"|"clear": 
####### 1. log - creates a log file. Containing relative path of all files and sub-folders of the oss folder. Log file is created in the folder where this script is executed(usually in folder C:\work\NetAdvantage\DEV\jQuery\<version>\Builds\JavaScript)
####### 2. clear - remove all files(without folders) specified in the log file(if exists)
####### If argument is not specified then the script first executes clear command after that the log file is created(the old one is removed if exists). 
####### The script iterates through all files and sub-folders of the oss folder recursively and creates subfolders in the target folder(if not exist) and creates hard (symbolic) links for the files in target folder
#########################################

$ossFolder = "C:\oss\ignite-ui\src\" # configure path to your OSS folder(including src folder)
$targetFolder = "..\..\Source\ClientUI"
$logFileName = "ossPaths.txt"

$command = $args[0]
# check if $ossFolder hasn't \ at the end of the string
If ($ossFolder.Substring($ossFolder.Length - 1) -ne "\") {
	$ossFolder = "$ossFolder\"
}

########################################################
############## Helper Functions ########################
########################################################
Function Clear-Files ($folder)
{
	$contentLog = Get-Content $logFilePath

	foreach ($line in $contentLog) {
		$fn = "$($targetFolder)\$($line)"
		Remove-SymLink $fn
	}
}
Function New-SymLink ($link, $target)
{
	If (-not (Test-Path $target) -and ((Get-Item $link) -is [System.IO.DirectoryInfo]))
	{
		#invoke-expression "cmd /c mklink /D $target $link"
		Invoke-Expression "new-item $target -type directory -force"
	} Else {
		Write-Host "Hard link created: $target"
		invoke-expression "cmd /c mklink /H $target $link"
	}
}
Function Remove-SymLink ($link)
{
	If ((Test-Path $link) -and -not ((Get-Item $link) -is [System.IO.DirectoryInfo]))
	{
		Remove-Item $link
	}
}

Function IterateFiles-ExecCommand ($folder, $command) 
{
	#iterate files in folder(specified by the first parameter) and execute $command - "log" or "clean"
	get-childitem $folder -recurse | % { 
		$fullName = $_.FullName
		$relativePath = $fullName -replace [Regex]::Escape("$folder")# get relative path
		
		Add-Content $logFilePath $relativePath # save in log file relative(to the folder) file path
		If ($command -ne "log") {
			New-SymLink "$($folder)\$($relativePath)" "$($targetFolder)\$($relativePath)" # creeate symbolic link
		}
	}

}
########################################################


$invocationPath = (Get-Variable MyInvocation).Value
$currentFolder = Split-Path $invocationPath.MyCommand.Path
#get absolute path for the target folder
$targetFolder = $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($targetFolder)
$logFilePath = "$($currentFolder)\$logFileName"


switch ($command) 
{
	"clear" {
		Clear-Files $logFilePath
	}
	default {
		#clear files
		If ($command -ne "log") 
		{
			Clear-Files $logFilePath
		}
		#re-create log file
		New-Item $logFilePath -type file -force
		IterateFiles-ExecCommand $ossFolder  $command
	}
}