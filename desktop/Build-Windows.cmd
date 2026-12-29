@echo off
setlocal
cd /d "%~dp0"
set "CSC=%WINDIR%\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
set "NSIS=%ProgramFiles(x86)%\NSIS\makensis.exe"
if not exist "%NSIS%" set "NSIS=%ProgramFiles%\NSIS\makensis.exe"
if not exist "%NSIS%" (echo Install NSIS 3 first. & exit /b 1)
if not exist "%CSC%" (echo .NET Framework compiler missing. & exit /b 1)
if not exist release\web mkdir release\web
copy /Y ..\FocusFlow-Phase6.html release\web\index.html || exit /b 1
xcopy /I /Y ..\licenses release\licenses || exit /b 1
"%CSC%" /target:winexe /optimize+ /platform:x64 /out:release\FocusFlow.exe /win32icon:FocusFlow.ico /r:System.Drawing.dll /r:System.Windows.Forms.dll /r:release\Microsoft.Web.WebView2.Core.dll /r:release\Microsoft.Web.WebView2.WinForms.dll FocusFlow.cs || exit /b 1
"%NSIS%" installer.nsi
