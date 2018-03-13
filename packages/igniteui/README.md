IgniteUI build [![Build Status](http://tfs.infragistics.local:8080/tfs/Engineering/_apis/public/build/definitions/2508f8d3-2521-4f39-81ee-23a6a75581bf/1395/badge)](http://tfs3.infragistics.local:8080/tfs/Engineering/_apis/public/build/definitions/2508f8d3-2521-4f39-81ee-23a6a75581bf/1395/badge) 
==================================================

How to get started?
--------------------------------------
0. Clone the ignite-ui repository.
1. Install NodeJS (http://nodejs.org/).
2. Install Java (https://java.com/en/download/manual.jsp).
3. Install Git and use it as CLI. You can also use Windows PowerShell. It's seems Git (http://git-scm.com/downloads) is easier solution in our case, cause there is context menu and "Git bash here" command.
   If you install a CLI and you have the option to add the paths to the PATH variable, choose it. The Git should do it by defualt.
   If you have the following problem: "error: ENOENT, stat C:\Users\RT\AppData\Roaming\npm", just manully create "npm" folder in that directory, as it is suggested here: http://stackoverflow.com/questions/25093276/node-js-windows-error-enoent-stat-c-users-rt-appdata-roaming-npm.
4. Setup the staging proget registry for the @infragistics scope  
	run  
	`npm adduser --registry=http://proget.infragistics.local:81/npm/IgniteUI/ --scope=@infragistics --always-auth`  
	login with your staging credentials, replacing '@' in your username with '!!', and then  
	`npm config set @infragistics:registry http://proget.infragistics.local:81/npm/IgniteUI/`  
5. (option A) Right click on the IgniteUI file and click "Run with PowerShell". This is mandatory for GitBash > 2.0, bacause using it you cannot execute PowerShell scripts.
   From there on, you can use only GitBash.
  (option B) Open the root folder. Then right click in the folder and from the context menu select Git Bash menu item.
   If you don't have Git Bash then open the console and navigate to that folder. This is valid if you have GitBash version < 2.0.
   Run `IgniteUI.ps1` using PowerShell or Git bash and if you have some problems check this soltuion: http://stackoverflow.com/questions/20666989/bower-enogit-git-is-not-installed-or-not-in-the-path.
	a. This will install all the needed node modules. 
	b. It will also install all the bower libraries, mainly needed by the DevTests 
		(see devTests references are now pointing to /bower_components).
	c. Will run verify (steps 5,6) that will run JsHint, QUnit and Coverage.
	Inspect the `IgniteUI.ps1` file to see which command are used and go to the `IgniteUI.ps1` section below.
6. That's all. Check the result in the console and fix any errors. For more information read the paragraphs below.

7. Use 'grunt hint' to check if all the IgniteUI scripts are valid. 
	Go to jshint/report.html to see for errors.
8. Use 'grunt cs' to check the code stlying, using JSCS.
9. Use 'grunt test' to run qunit test and in the same time to get test coverage reports. 
	Go to tests/qunitReport.html to see the generated QUnit html reports and in the tests/coverageReport folder to see coverage report.
10. Use 'grunt verify' to run all the above (jshint, qunit, coverage). Before that you can go to 'nodemailer/options/recipients' configuration in the Gruntfile.js 
	and put only your mail if you want to receive jshint and test reports on the mail and not to send your local results to the others.
	Mails are not send when you run verify/hint/test for specific control. In this case the results will be automatically opened in your default browser.
11. Use 'grunt watch' to check jscs, jshint on changed files and perform copy task on the modified files(added, deleted, updated) located under Source/ClientUI/js/ folder on each save of the source file, you are working on.
12. Use 'grunt copy:syncFiles' to copy files and sub-folders from the open-source folder to your DEV branch folder. Before run this task you should configure in the Gruntfile.js variable "config/ossDir".
NOTE: if you are specifying absolute path - use "/" as directory separator character.
13. Use "syncOssFiles.ps1" to synchronize files between oss folder and DEV source folder. Running this script goes through all sub-folder(recursively) and files of the oss folder and creates hard symbolic links in target folder(branch source DEV folder). 
If there are folders that does not exist in the DEV source folder the script will automatically create. It will make a log file of all folders and files of the oss folder. This log file could be used later to remove the files from the DEV source folder.

IgniteUI.ps1
--------------------------------------
This file will be used by the build and the following steps will be executed with each build:
	1. Install Grunt CLI. 
			(npm install -g grunt-cli bower)
	2. Install NPM modules. 
			(npm install)
	3. Clear the folders from previously executed automation. 
			(grunt clean:all)
	3. Install Bower components. 
			(bower install)
	4. Built KnockoutJS source file. (The only library that doesn't have by default it's source file minified and combined).
			(cd bower_components/knockoutjs
			grunt --force
			cd ../..)
	5. Verify all the code for JSHint errors, run all the tests with instrumented files, generate coverage report. 
		This will be run for all controls. If you want to run for a single control, or run seperate task, only jshint, see the section below with the commands.
			(grunt verify). 

Commands
--------------------------------------
Open a command-line interface at the root of the repository and work with the following commands:

grunt verify (This is doing: hint + cs + test + send mail)
grunt hint
grunt cs
grunt test
grunt watch

grunt verify:angular (This is doing: grunt hint:angular + grunt test:angular)
grunt verify:dv
grunt verify:combo
grunt verify:grid
grunt verify:grid-paging (This will run only the tests for grid paging. The name of the folder that contains the tests is used)
grunt verify:grid-columnfixing-filtering (This will run only the filtering tests for grid columnfixing feature. Such features are columnfixing and updating. The name of the folders that contain the tests are used)
grunt verify:grid-updating-addrow (This will run only the add row tests for grid updating feature. Such features are columnfixing and updating. The name of the folders that contain the tests are used)
grunt verify:dialog
grunt verify:tree
grunt verify:editors
grunt verify:htmleditor
grunt verify:rating
grunt verify:splitter
grunt verify:templating
grunt verify:managers
grunt verify:upload
grunt verify:videoplayer
grunt verify:kncokout

How to add new control to automation?
--------------------------------------
Go to jQuery/2017.1/Builds/JavaScript/config/ folder. 
Create a folder new_control that should contain the following files:
	1. jshint.json - put the source files of the new_control that need to be checked for JSHint errors.
	2. tests.json - put reference to QUnit tests for the new_control
	3. instrument.json - put the source files that are going to be instrumented and used by the tests for the new_control.
You can simply copy the folder of some other control (grid) and change the configuration for the new_control. You also don't need to change Gruntfile.js.
Now by calling grunt verify:new_control, all the automation described above, will be executed.

GRUNT
--------------------------------------
Discover the Gruntfile.js for more details about configuring the IgniteUI task.
'Verify' task will:
	1. Run JsHint verification.
	2. Instrument IgniteUI source files.
	3. Run QUnit test, using the instrumented files (Check the references Dev test).
	4. Check the test coverage, using the instrumented files.
	5. Send mail with the results or will open results in the browser.

Grunt is configured to continue on error (force options is set to true), so that when an error occurs, build continues its execution.

BOWER
--------------------------------------
All the third-party libraries are maintained by Bower module and are kept in the bower_components folder.
The tests and eventually the DEV samples (for the future) will reference everything from there.

JSHINT
--------------------------------------
Some of the files are ignored (see 'ignores' option in jshint configuration in Gruntfile.js).
Mainly these are the auto-generated files for the chart and the map.
Check results in the jshint/report.html

JSCS
--------------------------------------
Tool for code style checks. The preset of jQuery is used, with little modifications https://github.com/jscs-dev/node-jscs/blob/master/presets/jquery.json.
Check results in the jscs/report.html


QUNIT & COVERAGE
--------------------------------------
The files are instrumented by the 'grunt-istanbul' node module, 
	while test and coverage over instrumented files, are run by the 'grunt-qunit-istanbul'. 
This is needed because the 'grunt-qunit-istanbul' is not able to generate the instrumented files,
	due to a problem in the module or due to my inability to configure 'grunt-qunit-istanbul' module. 
The instrumented files are generated in the tests/instrumentedFiles/ folder
	and all the tests are referencing the needed files from there.
Then you can find the Qunit report in the tests/qunitReport.html coverage report in the tests/coverageReport folder. 
The coverage report colors are described here: https://github.com/gotwarlost/istanbul/issues/111.

VERIFY
--------------------------------------
When you start to work on source file (for example infragistics.ui.combo.js) if you type 'grunt watch' then anytime you save the source file, jshint will be run and will tell you about errors.

CUCUMBER JS
--------------------------------------
There are some node modules and grunt modules that allow to write scenarios and run automation tests using JavaScript only.
For the moment such test are not existing, but any new control may have those types of tests.

CONTROL SPECIFIC TOOLS
--------------------------------------
The Grunt is configured so that if you work on a specific control locally, 
	you can run jshint, tests and coverage only for that specific control.

1. Use 'grunt hint:grid', if you want to run jshint only for the grid. The report will go to jshint/report.html
2. Use 'grunt instr:grid' to instrument source files of the grid. Files go to coverage/instrumentedFiles.
3. Use 'grunt test:grid', if you want to run Qunit tests and code coverage for the grid.
4. Use 'grunt verify:grid' to run all the above (jshint, qunit, coverage) for the grid only.
5. Use 'grunt verify:grid-paging' to run all the above, for the grid paging feature only. 
	Note that the suffix -paging is coming from the name of the folder, that contians the tests "DEV\jQuery\2017.1\Tests\Dev\grid\paging".
	Some of the commands are:
		- grunt verify:grid-appendrowsondemand
		- grunt verify:grid-cellmerging
		- grunt verify:grid-checkboxe
		...

FAQ
--------------------------------------
1. Do we use latest version of node modules and bower components (check 'package.json' and 'bower.json')?  

	For the moment no, but we should decide how to proceed here. Please share your opinion.
	Maybe it's good to have some versions of the node modules that are not changed so frequently - this will give some stability, while build is exectued.
	The bower components in other hand my have always latest, this will ensure that build will always operate with latest version of any third-party library that we are using.
	In this way we detect any problems of IgniteUI controls, when integrated with latest version of libraries our controls depend on.\
    
2. Which are the JSHINT options?  

	Check JSHint configuration in the Gruntfile.js. Do we need to enable quotmark: "double"?

3. How can I see and queue 17.2 builds?  In particular I'd need the product, dev samples, client-side API, and MVC API builds?  

    All of the build definitions are available in the Build & Release tab on top of the web access.  
    Here's the [link](http://tfs.infragistics.local:8080/tfs/Engineering/NetAdvantage/ES/_build?_a=allDefinitions&path=%5CProducts%5CIgniteUI)
	
	Is the `ignite-ui-ci` build now the equivalent of the nightly build?  If so, how do I get the build output?  `\\igbgsofsmb2\Builds\NetAdvantage for jQuery\2017.2\Binaries\ignite-ui-ci.Ignite.UI.17.2.56\Dist`?  Where are the client-side API and MVC API builds and outputs?
    It is not equivalent. The ignite-ui-ci build is only a continous integration build. The only output is the ignite-ui-full npm package. The nightly build equivalent will be the installer build.  
    [Link to builds document](https://infragisticsinc297.sharepoint.com/Groups/ProdDev/NetAdvantage/_layouts/15/WopiFrame.aspx?sourcedoc={afbd4338-92ae-439d-8959-74b0ee6c275a}&action=edit)  

4. When does `i18n` happen?  When new features or bug fixes are merged into master?  Or do I have to check all branches all the time?

    We will follow the same process as on GitHub. The developer will notify you when they implement a change to the `i18n`, and you will introduce your changes in their branch.  
    The change will make it into master with the pull request from the specific branch.

5. What is the status of the Git repo?  The 17.1 branch in TFS is ahead of it.  Do we all have to manually sync our changes?  I can't do that unless the control code to support it is there.  

    At this point the 17.1 branch should not be ahead, except for bug fixes that are pull requested but not merged yet.
    Unfortunatelly, we cannot merge between 17.1 and 17.2 and we're performing manual merging between the two. :(
    
6. Where are the MVC APIs stored?  I see them in igniteui-ui/ProductGuidance/Documentation/API, but you told me this would not be the correct location.  Where should I update them?

    I have just created a new repo for that - ignite-ui-mvc-api. I will move the files tomorrow morning.    

7. Do you have a list of the repositories and links to them?  For example, mvc, samples.  

    All of the repositories are available through the drop down in the top left corner of the web access.
    ![Repositories](repositories.png)

8. Is there a 17.2 dev or staging server so that I can test out the 17.2 builds on samples?  I also run my automation tests using the dev server for CDN.  Is it available?

    The samples build will be setup soon. There isn't one yet.

TODO ==================>

SERVER, LIVERELOAD

Use HTML sample (from samples/dev for example), with reference to the IgniteUI source files, and run a server using that sample.
This will allow us to:
	1. Run an HTML sample in the browser
	2. Refresh the sample, any time we save source file.
	3. Eventually do the the same for dev tests and check it the tests are passing and the % of the test coverage.

COMBINE, MINIFY
--------------------------------------
Combine all the ignite-ui controls or some specific group of them and then minify that file. 
This can mainly be used by the build, but also can resolve locally problems with that process.

CUCUMBERJS
--------------------------------------
Write Automation tests using Cucumber JS.
	

