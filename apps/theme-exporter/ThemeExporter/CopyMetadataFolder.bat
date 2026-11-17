@ECHO OFF
setlocal

IF NOT EXIST %1App_Data\metadata (
	xcopy %1..\modules\samples-browser\IgniteUI.SamplesBrowser\IgniteUI.SamplesBrowser\App_Data\metadata %1App_Data\metadata /E /I
) ELSE (
	echo Directory '%1App_Data\metadata' already exists.
)

endlocal
rem ECHO ON