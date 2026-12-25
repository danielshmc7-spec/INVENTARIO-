!macro customInstall
  MessageBox MB_YESNO|MB_ICONQUESTION "¿Crear un acceso directo en el escritorio?" /SD IDNO IDNO +2
  CreateShortCut "$DESKTOP\Mi Control Académico.lnk" "$INSTDIR\${APP_EXECUTABLE_FILENAME}"
!macroend
!macro customUnInstall
  Delete "$DESKTOP\Mi Control Académico.lnk"
!macroend
