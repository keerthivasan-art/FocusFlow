Unicode true
!include "x64.nsh"
Name "FocusFlow"
OutFile "FocusFlow-Setup-x64.exe"
Icon "FocusFlow.ico"
UninstallIcon "FocusFlow.ico"
RequestExecutionLevel user
InstallDir "$LOCALAPPDATA\Programs\FocusFlow"
SetCompressor /SOLID lzma
Page instfiles
UninstPage uninstConfirm
UninstPage instfiles
Function .onInit
  ${IfNot} ${RunningX64}
    MessageBox MB_OK "FocusFlow requires 64-bit Windows."
    Abort
  ${EndIf}
  System::Call 'kernel32::OpenMutexW(i 0x100000, i 0, w "Local\FocusFlowPhase3") p.r0'
  StrCmp $0 0 done
  MessageBox MB_OK "Close FocusFlow before installing."
  Abort
  done:
FunctionEnd
Section
  SetOutPath "$INSTDIR"
  File /r "release\*"
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  CreateShortcut "$DESKTOP\FocusFlow.lnk" "$INSTDIR\FocusFlow.exe"
  CreateShortcut "$SMPROGRAMS\FocusFlow.lnk" "$INSTDIR\FocusFlow.exe"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\FocusFlow" "DisplayName" "FocusFlow"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\FocusFlow" "DisplayIcon" "$INSTDIR\FocusFlow.exe"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\FocusFlow" "UninstallString" '"$INSTDIR\Uninstall.exe"'
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\FocusFlow" "DisplayVersion" "6.0.0"
  MessageBox MB_YESNO "Open FocusFlow now?" /SD IDNO IDNO end
  Exec '"$INSTDIR\FocusFlow.exe"'
  end:
SectionEnd
Section "Uninstall"
  System::Call 'kernel32::OpenMutexW(i 0x100000, i 0, w "Local\FocusFlowPhase3") p.r0'
  StrCmp $0 0 done
  MessageBox MB_OK "Close FocusFlow first."
  Abort
  done:
  Delete "$DESKTOP\FocusFlow.lnk"
  Delete "$SMPROGRAMS\FocusFlow.lnk"
  DeleteRegValue HKCU "Software\Microsoft\Windows\CurrentVersion\Run" "FocusFlow"
  DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\FocusFlow"
  Delete "$INSTDIR\web\index.html"
  RMDir "$INSTDIR\web"
  Delete "$INSTDIR\FocusFlow.exe"
  Delete "$INSTDIR\Microsoft.Web.WebView2.Core.dll"
  Delete "$INSTDIR\Microsoft.Web.WebView2.WinForms.dll"
  Delete "$INSTDIR\WebView2Loader.dll"
  Delete "$INSTDIR\WebView2-LICENSE.txt"
  Delete "$INSTDIR\licenses\*.txt"
  RMDir "$INSTDIR\licenses"
  Delete "$INSTDIR\Uninstall.exe"
  RMDir "$INSTDIR"
SectionEnd
