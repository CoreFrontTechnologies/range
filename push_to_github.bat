@echo off
setlocal enabledelayedexpansion

echo ==============================================================================
echo RANGE — Repository Sync Script
echo Remote: https://github.com/CoreFrontTechnologies/range.git
echo ==============================================================================

cd /d "%~dp0"

echo [1/5] Initializing Git repository...
if not exist ".git" (
    git init
    if !ERRORLEVEL! neq 0 (
        echo Error: Git initialization failed.
        pause
        exit /b !ERRORLEVEL!
    )
)

echo [2/5] Configuring Git remote origin...
git remote remove origin 2>nul
git remote add origin https://github.com/CoreFrontTechnologies/range.git

echo [3/5] Setting default branch to main...
git branch -M main

echo [4/5] Staging all project files...
git add -A
git commit -m "Complete production release of RANGE performance marketing platform"

echo [5/5] Pushing to GitHub (origin main)...
git push -u origin main

if !ERRORLEVEL! equ 0 (
    echo.
    echo ==============================================================================
    echo SUCCESS: Project repository successfully pushed to GitHub!
    echo URL: https://github.com/CoreFrontTechnologies/range.git
    echo ==============================================================================
) else (
    echo.
    echo ==============================================================================
    echo NOTICE: If authentication was requested, please ensure you are logged into
    echo GitHub via Git Credential Manager or Personal Access Token (PAT).
    echo ==============================================================================
)

pause
