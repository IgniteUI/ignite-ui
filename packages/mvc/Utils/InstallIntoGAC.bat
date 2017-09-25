@ECHO OFF
setlocal

Set ASSEMBLYNAME = %1
Set DLLNAME = %2

gacutil.exe -u %1


IF EXIST %2 (
	sn.exe -Vr %2
	gacutil.exe -i %2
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