@echo off
echo =========================================================================
echo  BUILDING SAMUEL.A.I AND EXPONENTIAL ENERGY EXECUTABLES (v4.0.0)
echo  Author: Samuel Hasiholan Omega Purba, S. Tr. T. (ORCID: 0009-0003-8271-9214)
echo =========================================================================
echo [*] Compiling SamuelAI.exe (Primary Gateway)...
"C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe" @build_samuelai.rsp
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Failed to compile SamuelAI.exe.
    exit /b %ERRORLEVEL%
)

echo [*] Compiling ExponentialEnergy.exe (Dedicated Smart Grid Engine)...
"C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe" @build_exponentialenergy.rsp
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Failed to compile ExponentialEnergy.exe.
    exit /b %ERRORLEVEL%
)

echo =========================================================================
echo  [SUCCESS] Both SamuelAI.exe and ExponentialEnergy.exe compiled 100%!
echo =========================================================================
