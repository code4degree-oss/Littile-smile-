param(
  [string]$Message = "Update Little Smiles website"
)

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

Write-Host "1/3 Verifying SEO, sitemap, and asset links..." -ForegroundColor Cyan
node scripts/verify.mjs
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

$status = git status --porcelain
if (-not $status) {
  Write-Host "No local changes to commit." -ForegroundColor Yellow
  exit 0
}

Write-Host "2/3 Staging and committing changes..." -ForegroundColor Cyan
git add -A
git commit -m $Message
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "3/3 Pushing to GitHub (triggers CI + Vercel deploy)..." -ForegroundColor Cyan
git push origin main
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "Done! Changes pushed to GitHub; Vercel will auto-deploy shortly." -ForegroundColor Green
