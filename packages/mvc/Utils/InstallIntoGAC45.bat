@ECHO ON
setlocal
 
IF EXIST "%PROGRAMFILES(X86)%" (
 SET BIN="C:\Program Files (x86)\Microsoft SDKs\Windows\v8.1A\bin\NETFX 4.5.1 Tools\"
) ELSE (
 SET BIN="C:\Program Files\Microsoft SDKs\Windows\v8.1A\bin\NETFX 4.5.1 Tools\"
)

Set ASSEMBLYNAME = %1
Set DLLNAME = %2

rem removing the unistall and instead forcing the install with the option /f
rem this is required because the uninstall removes all versions of the assembly with that name
rem as is the case with the Mvc project which has two versions
rem %BIN%gacutil.exe /u %1


IF EXIST %2 (
	%BIN%sn.exe -Vr %2
	%BIN%gacutil.exe /i %2 /f
) ELSE (
	echo File '%2' does not exist.
	pause.
)

IF NOT ERRORLEVEL 0 (
	echo.
	echo GacUtil had return code '%ERRORLEVEL%'.
	pause.
)

endlocal
rem ECHO ON
rem pause