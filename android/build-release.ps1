$ErrorActionPreference = 'Stop'

if (-not $env:JAVA_HOME) {
    $env:JAVA_HOME = 'C:\Program Files\Android\Android Studio\jbr'
}

$securePass = Read-Host 'Keystore password' -AsSecureString
$bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($securePass)

Push-Location $PSScriptRoot
try {
    $env:MYAPP_RELEASE_STORE_PASSWORD = [Runtime.InteropServices.Marshal]::PtrToStringAuto($bstr)
    .\gradlew.bat assembleRelease bundleRelease
}
finally {
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)
    Remove-Item Env:MYAPP_RELEASE_STORE_PASSWORD -ErrorAction SilentlyContinue
    Pop-Location
}
