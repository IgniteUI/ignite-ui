<#
.SYNOPSIS
    Checks the assemblies inside the wrappers' NuGet packages (Infragistics.Web.Mvc.4, Infragistics.Web.Mvc.5 and
    Infragistics.Web.AspNetCore, each English and .JP, licensed and trial).

.DESCRIPTION
    Every assembly in them must be strong-named with the pinned public key. With -Signed, every assembly must also be
    Authenticode-signed by a pinned certificate (Assert-PackageSignatures.ps1, as igniteui-blazor checks its package).
    Fails unless it finds all 12 packages.
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory)]
    [string]$PackageFolder,

    [Parameter(Mandatory)]
    [string]$ExpectedPublicKeyPath,

    [Parameter(Mandatory)]
    [string]$ExpectedCertificateSha256Path,

    [switch]$Signed
)

$ErrorActionPreference = 'Stop'

$packages = @(Get-ChildItem -LiteralPath $PackageFolder -Recurse -File | Where-Object Name -Like 'Infragistics.Web.*.nupkg')
if ($packages.Count -ne 12) {
    throw "Expected the 12 wrapper packages under '$PackageFolder', found $($packages.Count)."
}

foreach ($package in $packages) {
    Write-Host "$($package.Directory.Name)/$($package.Name)"
    $workingDirectory = Join-Path ([System.IO.Path]::GetTempPath()) "wrapper-packages\$($package.Directory.Name)\$($package.BaseName)"
    if ($Signed) {
        & (Join-Path $PSScriptRoot 'Assert-PackageSignatures.ps1') -PackagePath $package.FullName `
            -ExpectedPublicKeyPath $ExpectedPublicKeyPath -ExpectedCertificateSha256Path $ExpectedCertificateSha256Path `
            -WorkingDirectory $workingDirectory
        continue
    }
    try {
        New-Item -ItemType Directory -Path $workingDirectory -Force | Out-Null
        # Expand-Archive only accepts .zip, so the package is copied under a name it will open.
        $archivePath = Join-Path $workingDirectory 'package.zip'
        Copy-Item -LiteralPath $package.FullName -Destination $archivePath -Force
        Expand-Archive -LiteralPath $archivePath -DestinationPath (Join-Path $workingDirectory 'package') -Force
        & (Join-Path $PSScriptRoot 'Assert-AssemblyStrongName.ps1') -Path (Join-Path $workingDirectory 'package') `
            -ExpectedPublicKeyPath $ExpectedPublicKeyPath
    }
    finally {
        Remove-Item -LiteralPath $workingDirectory -Recurse -Force -ErrorAction SilentlyContinue
    }
}
