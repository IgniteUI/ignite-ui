The functionality of Script Combiner is based on structure/rules/dependencies defined by the loader.js files.
See notes below about their locations.

In order to use script combiner, all original SOURCE js, css and image files related to widgets should copied to "Resources" directory.
The "Resources" should contain 2 child sub directories: "Release" and "Trial".
The "Release" and "Trial" should contain child sub directories named by version starting with "13.2".
When new versions are released, then corresponding new directories should be added to project.
For example: ~/Resources/Trial/14.1/*.*


None of actual css/js/image files are included in project, but only all expected directories are defined.
Those files should be copied from installation or other sources. The js and css files should have minimum possible size (obfuscated/minimized version).

The resources related to "mobile" widgets should be located in subdirectories "mobile". For example, ~/Resources/Release/13.2/mobile/*.*

Locations of resource files should match with locations of files expected by "infragistics.loader.js" and "infragistics.mobile.loader.js".
Actual resource files should be at exactly same locations as corresponding files in tfs:
/jQuery/2013.2/Source/ClientUI/*.*
and
/jQuery/2013.2/Source/MobileUI/*.*

Locations of currently used loader files for 13.2 (same as in tfs):
~/Resources/Release/13.2/js/infragistics.loader.js
~/Resources/Release/13.2/mobile/js/infragistics.mobile.loader.js
~/Resources/Trial/13.2/js/infragistics.loader.js
~/Resources/Trial/13.2/mobile/js/infragistics.mobile.loader.js


Examples of required resource files which should be copied to project:
1.
~/Resources/Release/13.2/js/modules/infragistics.ui.combo.js
...
2,
~/Resources/Release/13.2/js/modules/infragistics.chart_categorychart.js
...
3.
~/Resources/Release/13.2/js/modules/i18n/infragistics.datasource-en.js
...
4.
~/Resources/Release/13.2/css/structure/images/igBigPauseButton.png
...
5.
~/Resources/Release/13.2/css/structure/images/igCheckBox/ig_checkbox_off.gif
...
6.
~/Resources/Release/13.2/css/structure/modules/infragistics.ui.dialog.css
...
7.
~/Resources/Release/13.2/css/themes/metro/infragistics.theme.css
...
8.
~/Resources/Release/13.2/css/themes/metro/images/*.*
...
9.
~/Resources/Release/13.2/mobile/js/modules/i18n/infragistics.mobileui.list-en.js
...
etc.


The "Temp" directory of project (it is checked/created dynamically) is used as destination of temporary files.
That will contain custom/combined js/css and copies of theme/images files, which will be deleted automatically after output zip file was created.
The "Cache" directory of project (it is checked/created dynamically) is used as destination for final zip files.
It will contain child sub directories for latest combinations of options selected by end user.
If another end user selected same options as previous user, then building temporary files will be skipped and existing zip file will be sent to user.

The "Cache" and each its subdirectory will contain "expiration.txt" file, which contains time (ticks) when zip file was created or last time when zip file was sent to end user.
The expiration time-span is defined by ScriptCombinerController.CACHE_EXPIRATION. That constant can be set to any value (I guess something around a month is reasonable).
If there is not enough space on server, then time span of CACHE_EXPIRATION can be reduced to any value: week(s), day(s), hour(s) or minute(s).
The "Cache" directories/files are validated/cleared at the time when new user is logged on (application started).

The locations/path of "Resources", "Temp" and "Cache" are defined by following entries in web.config:
1. resources_path
2. temp_path
3. output_cache_path

The web.config also contains entries for following options/constants/properties, which can be used to modify functionality of ScriptCombiner:
4. default_version
5. use_short_version_in_file_name
6. use_underscore_in_file_name
7. cache_expiration_time_span


