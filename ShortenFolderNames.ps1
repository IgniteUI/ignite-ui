$rootFolder = $args[0]

cd $rootFolder;

do
{
    $subFolders = Get-ChildItem -Path $rootFolder -Directory -Recurse | Where-Object { $_.Name -eq "node_modules" } 
    $orderedFolders = $subFolders | Sort-Object { $_.FullName } -Descending
    
    for($i=0; $i -lt $orderedFolders.Length; $i++)
    {
        $oldName = $orderedFolders[$i].FullName;
        $parentName = $orderedFolders[$i].Parent.FullName;
        $newName = Join-Path -Path $parentName -ChildPath "a";

        Write-Host "rename $oldName to $newName";
		Try
		{
			Rename-Item $oldName $newName;
		}Catch{}
		
    }
}while($subFolders.Length -gt 0)