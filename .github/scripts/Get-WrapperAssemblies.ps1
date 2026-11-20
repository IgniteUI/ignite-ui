<#
.SYNOPSIS
    Lists the assemblies of the wrappers that ship in the NuGet packages: Infragistics.Web.Mvc (MVC 4 and MVC 5) and
    Infragistics.Web.AspNetCore, with their Japanese satellite assemblies.

.DESCRIPTION
    Their build folders also hold the ASP.NET MVC, Json.NET and other assemblies the projects copy next to them, which
    are neither strong-named with the organization's key nor signed by this repository, so the checks take this list
    instead of the folders. Fails when an expected assembly is missing.
#>
[CmdletBinding()]
param(
    [string]$MvcRoot = (Join-Path $PSScriptRoot '..\..\packages\mvc')
)

$ErrorActionPreference = 'Stop'

$assemblies = @(
    foreach ($folder in 'mvc4', 'mvc5') {
        $bin = Join-Path $MvcRoot "Infragistics.Web.Mvc\bin\$folder"
        Get-Item -LiteralPath (Join-Path $bin 'Infragistics.Web.Mvc.dll')
        Get-Item -LiteralPath (Join-Path $bin 'ja\Infragistics.Web.Mvc.resources.dll')
    }
    $aspNetCoreBin = Join-Path $MvcRoot 'Infragistics.Web.AspNetCore\src\Infragistics.Web.AspNetCore\bin\Release'
    Get-ChildItem -LiteralPath $aspNetCoreBin -Recurse -File |
        Where-Object Name -In 'Infragistics.Web.AspNetCore.dll', 'Infragistics.Web.AspNetCore.resources.dll'
)

# One assembly and one Japanese satellite per target framework, net5.0 to net10.0.
$aspNetCoreCount = @($assemblies | Where-Object Name -Like 'Infragistics.Web.AspNetCore*').Count
if ($aspNetCoreCount -ne 12) {
    throw "Expected 12 Infragistics.Web.AspNetCore assemblies under '$aspNetCoreBin', found $aspNetCoreCount."
}

$assemblies | ForEach-Object { $_.FullName }
