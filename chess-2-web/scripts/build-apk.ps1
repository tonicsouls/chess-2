param(
  [string]$Stamp = (Get-Date -Format "MMdd-HHmm")
)

$ErrorActionPreference = "Stop"

$webRoot = Split-Path -Parent $PSScriptRoot
$repoRoot = Split-Path -Parent $webRoot
$apkProject = Join-Path $webRoot "android-apk"
$buildDir = Join-Path $apkProject "build"
$distDir = Join-Path $webRoot "dist"
$dateFolder = "$(Get-Date -Format 'yyyy-MM-dd')_main"
$releaseDir = Join-Path $repoRoot "releases\$dateFolder"
$outApk = Join-Path $releaseDir "CHESS_2_$Stamp.apk"

$javaHome = "C:\Program Files\Unity\Hub\Editor\6000.3.6f1-x86_64\Editor\Data\PlaybackEngines\AndroidPlayer\OpenJDK"
$androidSdk = "C:\Program Files\Unity\Hub\Editor\6000.3.6f1-x86_64\Editor\Data\PlaybackEngines\AndroidPlayer\SDK"
$androidJar = Join-Path $androidSdk "platforms\android-35\android.jar"
$buildTools = Join-Path $androidSdk "build-tools\36.0.0"

$aapt2 = Join-Path $buildTools "aapt2.exe"
$d8 = Join-Path $buildTools "d8.bat"
$zipalign = Join-Path $buildTools "zipalign.exe"
$apksigner = Join-Path $buildTools "apksigner.bat"
$javac = Join-Path $javaHome "bin\javac.exe"
$jar = Join-Path $javaHome "bin\jar.exe"
$keytool = Join-Path $javaHome "bin\keytool.exe"

if (-not (Test-Path $distDir)) {
  throw "dist directory not found at $distDir. Run npm run build first."
}

$env:JAVA_HOME = $javaHome
$env:PATH = "$(Join-Path $javaHome 'bin');$env:PATH"

New-Item -ItemType Directory -Force -Path $releaseDir | Out-Null
if (Test-Path $buildDir) {
  Remove-Item -Recurse -Force $buildDir
}
New-Item -ItemType Directory -Force -Path (Join-Path $buildDir "assets\web") | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $buildDir "gen") | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $buildDir "classes") | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $buildDir "dex") | Out-Null

# Copy compiled web dist into APK assets/web excluding Godot .import files
Get-ChildItem -Path $distDir -Recurse -File | Where-Object { $_.Extension -ne ".import" } | ForEach-Object {
  $rel = $_.FullName.Substring($distDir.Length).TrimStart('\', '/')
  $dest = Join-Path (Join-Path $buildDir "assets\web") $rel
  New-Item -ItemType Directory -Force -Path (Split-Path -Parent $dest) | Out-Null
  Copy-Item -Force $_.FullName $dest
}

Push-Location $apkProject
try {
  Write-Output "1/7 Compiling Android resources..."
  & $aapt2 compile --dir res -o "build\res.zip"
  if ($LASTEXITCODE -ne 0) { throw "aapt2 compile failed with exit code $LASTEXITCODE" }

  Write-Output "2/7 Linking APK resources and assets..."
  & $aapt2 link -o "build\unaligned.apk" -I $androidJar --manifest AndroidManifest.xml -A "build\assets" --java "build\gen" "build\res.zip" --auto-add-overlay
  if ($LASTEXITCODE -ne 0) { throw "aapt2 link failed with exit code $LASTEXITCODE" }

  Write-Output "3/7 Compiling Java sources..."
  & $javac --release 11 -cp $androidJar -d "build\classes" "build\gen\com\tonicsouls\chess2\R.java" "src\com\tonicsouls\chess2\MainActivity.java"
  if ($LASTEXITCODE -ne 0) { throw "javac failed with exit code $LASTEXITCODE" }

  Write-Output "4/7 Converting bytecode to DEX..."
  $classFiles = Get-ChildItem -Path "build\classes" -Recurse -Filter "*.class" | ForEach-Object { $_.FullName }
  & $d8 --min-api 24 --lib $androidJar --output "build\dex" @classFiles
  if ($LASTEXITCODE -ne 0) { throw "d8 failed with exit code $LASTEXITCODE" }

  Write-Output "5/7 Packaging classes.dex into APK..."
  & $jar uf "build\unaligned.apk" -C "build\dex" classes.dex
  if ($LASTEXITCODE -ne 0) { throw "jar uf failed with exit code $LASTEXITCODE" }

  Write-Output "6/7 Aligning APK..."
  & $zipalign -f -p 4 "build\unaligned.apk" "build\aligned.apk"
  if ($LASTEXITCODE -ne 0) { throw "zipalign failed with exit code $LASTEXITCODE" }

  $keystore = Join-Path $apkProject "debug.keystore"
  if (-not (Test-Path $keystore)) {
    Write-Output "Generating debug signing keystore..."
    & $keytool -genkeypair -v -keystore $keystore -alias androiddebugkey -keyalg RSA -keysize 2048 -validity 10000 -storepass android -keypass android -dname "CN=Chess2Debug,O=TonicSouls,C=US"
    if ($LASTEXITCODE -ne 0) { throw "keytool failed with exit code $LASTEXITCODE" }
  }

  Write-Output "7/7 Signing and verifying APK..."
  & $apksigner sign --ks $keystore --ks-pass pass:android --key-pass pass:android --out $outApk "build\aligned.apk"
  if ($LASTEXITCODE -ne 0) { throw "apksigner sign failed with exit code $LASTEXITCODE" }

  & $apksigner verify --verbose $outApk
  if ($LASTEXITCODE -ne 0) { throw "apksigner verify failed with exit code $LASTEXITCODE" }

  $apkSizeMb = [Math]::Round((Get-Item $outApk).Length / 1MB, 2)
  Write-Output "SUCCESS: Signed APK created at $outApk ($apkSizeMb MB)"
}
finally {
  Pop-Location
}
