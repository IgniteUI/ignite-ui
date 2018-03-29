$outputJSDir = "output\js\modules"
$outputDir = "output"

$xPlatPath = "node_modules\@infragistics\ignite-ui-xplatform\js\modules"
$ossPath = "modules\igniteui\src"
$tfsGitPath = "Source\ClientUI"

Function New-SymLink ($link, $target)
{
	If (-not (Test-Path $target) -and ((Get-Item $link) -is [System.IO.DirectoryInfo]))
	{
		Invoke-Expression "new-item $target -type directory -force"
	} Else {

		Invoke-Expression "cmd /c mklink /H $target $link"
	}
}

Function Create-SymLinks ($folder)
{
	$fullFolderPath = [System.IO.Path]::GetFullPath((Join-Path (pwd) $folder))

	get-childitem $folder -recurse | ForEach-Object($_)  {
		$fullName = $_.FullName

		$relativePath = $fullName -replace [Regex]::Escape("$fullFolderPath")

		New-SymLink "$($folder)\$($relativePath)" "$($outputDir)$($relativePath)"
	}

}

# This may hang. If this happens stop the script and retry.
npm install @infragistics/ignite-ui-xplatform
git submodule update --remote

Remove-Item -Recurse -Force $outputDir

Create-SymLinks $ossPath
Create-SymLinks $tfsGitPath

# No point in creating links for the XPLAT files, since they are generated from C#
# and if you find an issue in them, you need to modify the C# files they are generated from.
robocopy $xPlatPath $outputJSDir *.js *.css /s