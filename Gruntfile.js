var year = new Date().getFullYear(),
	config = {
		scripts: "Source/ClientUI/js/**/*.js",
		scriptsDir: "Source/ClientUI/js",
		ossScriptsDir: "modules/igniteui/src/js",
		modulesDir: "Source/ClientUI/js/modules",
		ossModulesDir: "modules/igniteui/src/js/modules",
		mobileScripts: "Source/MobileUI/js/**/*.js",
		mobileScriptsDir: "Source/MobileUI/js/modules",
		extensions: "Source/ClientUI/js/extensions/**/*.js",
		extensionsDir: "Source/ClientUI/js/extensions",
		devTests: "Tests/DEV/**/*test*.htm*",
		devTestsDir: "Tests/DEV",
		// excelTestsDir: "../../../../XPlatform/2017.1/Source/Excel.JS/UnitTests/bin/scripts",
		// excelFilesDir: "../../../../XPlatform/2017.1/Source/Excel.JS/bin/scripts",
		// translatorDir: "../../../../Common/Translator/v02/Source/bin/build",
		currentBuildNumberPrefix: "17.2.",
		currentBuildNumberPrefixCI: "2017.2",
		sourceDir: "Source/ClientUI/",
		ossDir: "C:/oss/ignite-ui/src"
	},
	buildVersion = config.currentBuildNumberPrefix + "100";

module.exports = function (grunt) {

	// Manually build XPlat files list:
	var xplat = grunt.file.expand({ cwd: './node_modules/@infragistics/ignite-ui-xplatform/' }, 'js/modules/**/*.js');
	var ossFiles = grunt.file.expand({ cwd: './modules/igniteui/src/' }, 'js/modules/**/*.js')
	xplat = xplat.filter((n) => !ossFiles.includes(n));
	
	grunt.initConfig({
		config: config,
		xplatModules: xplat,
		pkg: grunt.file.readJSON("package.json"),
		jshint: {
			all: grunt.file.readJSON('config/all/jshint.json').config,
			options: {
				jshintrc: true,
				ignores: grunt.file.readJSON('config/all/jshintIgnore.json').config
			}
		},
		jscs: {
			src: grunt.file.readJSON('config/all/jshint.json').config,
			options: {
				config: ".jscsrc",
				maxErrors: null,
				excludeFiles: grunt.file.readJSON('config/all/jshintIgnore.json').config
			},
			changed: {
				expand: true,
				cwd: config.sourceDir,
				src: []
			}
		},
		qunit: {
			all: ["<%= config.devTests %>"],
			options: {
				timeout: 360000,
				"--web-security": "no",
				coverage: {
					src: grunt.file.readJSON('config/all/instrument.json').config,
					instrumentedFiles: "instrumentedFiles",
					disposeCollector: false,
					reportOnFail: false,
					linesThresholdPct: 0,
					statementsThresholdPct: 0,
					functionsThresholdPct: 0,
					branchesThresholdPct: 0
				},
				page: {
					viewportSize: { width: 1600, height: 800 }
				}
			}
		},
		copy: {
			dvJsDebug: {
				expand: true,
				cwd: './node_modules/@infragistics/ignite-ui-xplatform/Debug/',
				src: [
					"<%= xplatModules %>",
					'js/extensions/infragistics.ui.datachart.knockout-extensions.js'],
				dest: './dist/RELEASE/debug/',
				options: {
					process: function (content, srcpath) {
						return content.replace(/<build_number>/g, buildVersion).replace("<year>", year);
					}
				}
			},
			dvJs: {
				expand: true,
				cwd: './node_modules/@infragistics/ignite-ui-xplatform/',
				src: [
					"<%= xplatModules %>", // Must also include /encoding and dv /i18n folders
					'js/extensions/infragistics.ui.datachart.knockout-extensions.js',
					//exclude:
					// '!js/modules/*.util.*.js',
					// '!js/modules/infragistcs.datasource.js',
					// '!js/modules/infragistcs.templating.js'
				 ],
				dest: './dist/RELEASE/debug/',
				options: {
					process: function (content, srcpath) {
						return content.replace(/<build_number>/g, buildVersion).replace("<year>", year);
					}
				},
				// ,filter: function(filepath) {
				// 	console.log(filepath);
				// 	return true;
				// },
			},
			js: {
				expand: true,
				cwd: './Source/ClientUI/',
				src: ['js/**/*.js', "!js/modules/licensing.js"],
				dest: './dist/RELEASE/debug/',
				options: {
					process: function (content, srcpath) {
						return content.replace(/<build_number>/g, buildVersion).replace("<year>", year);
					}
				},
			},
			ossJs: {
				expand: true,
				cwd: './modules/igniteui/src/',
				src: 'js/**/*.js',
				dest: './dist/RELEASE/debug/',
				options: {
					process: function (content, srcpath) {
						return content.replace(/<build_number>/g, buildVersion).replace("<year>", year);
					}
				},
			},
			cssEn: {
				expand: true,
				cwd: './modules/igniteui/src/',
				src: ['css/**', "!css/structure/images/trial*.png", "!css/structure/modules/licensing.css"],
				dest: './dist/RELEASE/en'
			},
			cssJa: {
				expand: true,
				cwd: './modules/igniteui/src/',
				src: ['css/**', "!css/structure/images/trial*.png", "!css/structure/modules/licensing.css"],
				dest: './dist/RELEASE/ja'
			},
			cssTrialEN: {
				expand: true,
				cwd: './modules/igniteui/src/',
				src: ['css/**', "!css/structure/images/trial_JP.png"],
				dest: './dist/TRIAL/en'
			},
			cssTrialJa: {
				files: [
					{
						expand: true,
						cwd: './modules/igniteui/src/',
						src: ['css/**', "!css/structure/images/trial*.png"],
						dest: './dist/TRIAL/ja'
					},
					{
						src: './modules/igniteui/src/css/structure/images/trial_JP.png',
						dest: './dist/TRIAL/ja/css/structure/images/trial.png'
					}
				]
			},
			cssDebug: {
				expand: true,
				cwd: './modules/igniteui/src/',
				src: ['css/**', "!css/structure/images/trial*.png", "!css/structure/modules/licensing.css"],
				dest: './dist/RELEASE/debug'
			},
			jsen: {
				expand: true,
				cwd: './dist/RELEASE/debug/js/',
				src: '**/*.js',
				dest: './dist/RELEASE/en/js',
				options: {
					process: function (content, srcpath) {
						if (srcpath.indexOf("infragistics.loader.js") >= 0){
							// Set loader default locale:
							content = content.replace(/_defaultLocale:\s*""/, "_defaultLocale: \"en\"");
						}
						return content;
					}
				}
			},
			jsja: {
				expand: true,
				cwd: './dist/RELEASE/debug/js/',
				src: '**/*.js',
				dest: './dist/RELEASE/ja/js',
				options: {
					process: function (content, srcpath) {
						if (srcpath.indexOf("infragistics.loader.js") >= 0){
							// Set loader default locale:
							content = content.replace(/_defaultLocale:\s*""/, "_defaultLocale: \"ja\"");
						}
						return content;
					}
				}
			},
			jstrialen: {
				expand: true,
				cwd: './dist/RELEASE/debug/js/',
				src: '**/*.js',
				dest: './dist/TRIAL/en/js',
				options: {
					process: function (content, srcpath) {
						if (srcpath.indexOf("infragistics.loader.js") >= 0){
							// Set loader default locale:
							content = content.replace(/_defaultLocale:\s*""/, "_defaultLocale: \"en\"");
						}
						return content;
					}
				}
			},
			jstrialja: {
				expand: true,
				cwd: './dist/RELEASE/debug/js/',
				src: '**/*.js',
				dest: './dist/TRIAL/ja/js',
				options: {
					process: function (content, srcpath) {
						if (srcpath.indexOf("infragistics.loader.js") >= 0){
							// Set loader default locale:
							content = content.replace(/_defaultLocale:\s*""/, "_defaultLocale: \"ja\"");
						}
						return content;
					}
				}
			}
		},
		cssmin: {
			all: {
				files: [{
					expand: true,
					cwd: 'dist/',
					src: ['**/*.css', '!**/*.min.css', '!RELEASE/debug/**/*', '!TRIAL/**/modules/*.css'],
					dest: 'dist/'
				}]
			},
			trailModules: {
				files: []
			},
			structure: {
				options: {
					rebase: true
				},
				files: [{
					'dist/RELEASE/en/css/structure/infragistics.css': ['dist/RELEASE/en/css/structure/modules/*.css'],
					'dist/RELEASE/ja/css/structure/infragistics.css': ['dist/RELEASE/ja/css/structure/modules/*.css'],
					'dist/TRIAL/en/css/structure/infragistics.css': [
						'dist/TRIAL/en/css/structure/modules/*.css'
					],
					'dist/TRIAL/ja/css/structure/infragistics.css': [
						'dist/TRIAL/ja/css/structure/modules/*.css'
					]
				}]
			},
			debug: {
				options: {
					rebase: true,
					level: 0 //just rebase and combine, still minifies though
				},
				files: [{
					'dist/RELEASE/debug/css/structure/infragistics.css': ['dist/RELEASE/debug/css/structure/modules/*.css']}]
			}
		},
		replace: {
			oss: {
				src: ["<%= config.devTests %>",
					"!<%= config.devTestsDir %>/chart/**/*test*.htm*", "!<%= config.devTestsDir %>/gauge/**/*test*.htm*",
					"!<%= config.devTestsDir %>/grid/**/*test*.htm*", "!<%= config.devTestsDir %>/gridexcelexporter/**/*test*.htm*",
					"!<%= config.devTestsDir %>/olap/**/*test*.htm*", "!<%= config.devTestsDir %>/treegrid/**/*test*.htm*",
					"!<%= config.devTestsDir %>/mobile/**/*test*.htm*"],
				overwrite: true,
				replacements: [{
					from: '../src/',
					to: '../Source/ClientUI/'
				}, {
					from: '../../bower_components/',
					to: '/bower_components/'
				}, { // Loader tests use reference paths in the test, that's why the need to be also replaced. 
					from: 'indexOf("ignite-ui/src',
					to: 'indexOf("Source/ClientUI'
				}]
			}
		},
		nodemailer: {
			options: {
				transport: {
					type: "SMTP",
					options: {
						//host: "mailblast.infragistics.local", //With this server the JSHint mails are detected as spam
						host: "smtp.infragistics.local",
						port: 25,
						/*jshint -W106*/
						use_authentication: false,
						/*jshint +W106*/
						ssl: false
					}	
				},
				message: {
					from: "aspshared@infragistics.com"
				},
				recipients: [
					{
					  email: "PwnJS@infragistics.com",
					  name: "PwnJS"
					},
					{
					  email: "Phoenix@infragistics.com",
					  name: "Phoenix"
					},
					{
					  email: "Grinders@infragistics.com",
					  name: "Grinders"
					},
					{
						email: "Nova@infragistics.com",
						name: "Nova"
					},
					{
						email: "Zeus@infragistics.com",
						name: "Zeus"
					},
					{
						email: "X#@infragistics.com",
						name: "X#"
					},
					{
						email: "CodeX@infragistics.com",
						name: "CodeX"
					},
					{
						email: "Samsara@infragistics.com",
						name: "Samsara"
					}
				]
			},
			reportJSHint: {
				src: ["jshint/report.html"],
				options: {
					subject: "17.1 JSHint jQuery_{{build_number}}"
				}
			},
			reportJSCS: {
				src: ["jscs/report.html"],
				options: {
					subject: "17.1 JSCS jQuery_{{build_number}}"
				}
			},
			reportQUnit: {
				src: ["tests/qunitReport.html"],
				options: {
					subject: "17.1 QUnit jQuery_{{build_number}}"
				}
			},
			reportCoverage: {
				src: ["tests/coverageReport/index.html"],
				options: {
					subject: "17.1 Code Coverage jQuery_{{build_number}}"
				}
			}
		},
		http: { // Sends JSHint, QUnit and Coverage reports to the Product Metrics Service.
			hint: {
				options: {
					url: "http://internalapis.staging.infragistics.local/productmetrics/api/CodeAnalysisRuns?buildName=jQuery_{{build_number}}",
					method: "POST",
					ignoreErrors: true,
					headers: {
						'Content-Type': 'application/json'
					},
					encoding: 'utf8',
					body: function () {
						return JSON.stringify(grunt.file.readJSON('jshint/report.json'));
					},
					callback: function (err, response, body) {
						if (err) {
							console.log("JSHint report was not send to the Product Metrics Service. \n Error: " + err + "\n Response: " + response + "\n Body: " + body);
						}
					}
				},
				dest: 'jshint/apiJshintResponse.json'
			},
			qunit: {
				options: {
					url: "http://internalapis.staging.infragistics.local/productmetrics/api/TestRuns?buildName=jQuery_{{build_number}}",
					method: "POST",
					ignoreErrors: true,
					headers: {
						'Content-Type': 'application/json'
					},
					encoding: 'utf8',
					body: function () {
						return JSON.stringify(grunt.file.readJSON('tests/qunitReport.json'));
					},
					callback: function (err, response, body) {
						if (err) {
							console.log("QUnit report was not send to the Product Metrics Service. \n Error: " + err + "\n Response: " + response + "\n Body: " + body);
						}
					}
				},
				dest: 'tests/apiQunitResponse.json'
			},
			coverage: {
				options: {
					url: "http://internalapis.staging.infragistics.local/productmetrics/api/CodeCoverageRuns?buildName=jQuery_{{build_number}}",
					method: "POST",
					ignoreErrors: true,
					headers: {
						'Content-Type': 'application/json'
					},
					encoding: 'utf8',
					body: function () {
						var coverageReport, transformedReport, CodeCoverageRunDetail, name, fileName, fileResults,
							date = new Date();

						coverageReport = grunt.file.readJSON('tests/coverageReportJSON/coverage-summary.json');
						transformedReport = {
							"RunOn": date,
							"CodeCoverageRunDetails": []
						};

						for (fileName in coverageReport) {
							fileResults = coverageReport[fileName];
							name = fileName.replace("..\..\Source\ClientUI\js\modules", "");
							name = name.replace("..\..\Source\ClientUI\js\extensions", "");
							name = name.replace("\\", "");

							CodeCoverageRunDetail = {
								"OverallCoveragePercent": fileResults.lines.pct,
								"FunctionalArea": name
							};
							transformedReport.CodeCoverageRunDetails.push(CodeCoverageRunDetail);
						}

						return JSON.stringify(transformedReport);
					},
					callback: function (err, response, body) {
						if (err) {
							console.log("Coverage report was not send to the Product Metrics Service. \n Error: " + err + "\n Response: " + response + "\n Body: " + body);
						}
					}
				},
				dest: 'tests/apiCoverageResponse.json'
			}
		},
		clean: {
			all: ["jshint", "jscs", "temp"],
			results: ["jshint/*", "jscs/*"],
			jshint: ["jshint/*"],
			jscs: ["jscs/*"],
			tests: ["tests/err"],
			coverageTemp: [],
			temp: ["instrumentedFiles"],
			xplatbuild: [],
			build: ["dist/**/*", "!dist/.git/**/*", "!dist/TRIAL", "!dist/RELEASE", "!dist/TRIAL/package.json", "!dist/TRIAL/README.txt", "!dist/TRIAL/README.ja.txt", "!dist/RELEASE/package.json", "!dist/RELEASE/README.txt", "!dist/RELEASE/README.ja.txt"]
		},
		watch: {
			scripts: {
				files: [
					"<%= config.scripts %>"
				],
				tasks: ["jscs:changed", "jshint:changed", "copy:js"], 
				options: {
					spawn: false
				}
			}
		},
		open: {
			jshint: {
				path: 'jshint/report.html'
			},
			jscs: {
				path: 'jscs/report.html'
			},
			qunit: {
				path: 'tests/qunitReport.html'
			},
			coverage: {
				path: 'tests/coverageReport/index.html'
			}
		},
	    shell: {
	        startServer: {
	            command: 'powershell %CD%/startServer.ps1'
	        },
	        stopServer: {
	            command: 'powershell %CD%/stopServer.ps1'
			}
		},
		uglify: {
			source: {
				cwd: 'dist/',
				expand: true,
				src: ['RELEASE/**/js/**/*.js', '!RELEASE/**/js/modules/i18n/**/*.js', '!RELEASE/debug/js/**/*.js', 'TRIAL/**/js/**/*.js'],
				dest: 'dist/',
				options: {
					preserveComments: /(?:^!|@(?:license|preserve|cc_on))/,
					compress: false,
					mangle: false,
					ASCIIOnly: true
				}
			},
			localeen: {
				cwd: 'dist/RELEASE/en/js/modules/',
				expand: true,
				src: ['i18n/**/*.js'],
				dest: 'dist/RELEASE/en/js/modules/',
				options: {
					preserveComments: /(?:^!|@(?:license|preserve|cc_on))/,
					compress: false,
					mangle: false
				}
			},
			localeja: {
				cwd: 'dist/RELEASE/ja/js/modules/',
				expand: true,
				src: ['i18n/**/*.js'],
				dest: 'dist/RELEASE/ja/js/modules/',
				options: {
					preserveComments: /(?:^!|@(?:license|preserve|cc_on))/,
					compress: false,
					mangle: false
				}
			}
		},
	});

	// Event handling
	// grunt.event.on("qunit.moduleStart", function (name) {
	// 	require('./ReporterQUnit.js').initModule(name);
	// });
	// grunt.event.on("qunit.moduleDone", function(name, failed, passed, total) {
	// 	require('./ReporterQUnit.js').endModule(name, failed, passed, total);
	// });

	// grunt.event.on("qunit.done", function(failed, passed, total, runtime) {
	// 	require('./ReporterQUnit.js').endTest(failed, passed, total, runtime);
	// });
	
	// grunt.event.on("qunit.error.onError", function (message, stackTrace) {
	// 	require('./ReporterQUnit.js').onError(message, stackTrace);
	// });
	
	// grunt.event.on("qunit.fail", function (message, stackTrace) {
	// 	require('./ReporterQUnit.js').onError(message, stackTrace);
	// });

	// grunt.event.on("qunit.fail.timeout", function () {
	// 	require('./ReporterQUnit.js').onError("Timeout due to wrong references: Qunit and all other external references should reference files in Bower folder. The IgniteUI files should reference Source folder; ");
	// });

	// grunt.event.on("qunit.error", function (message, stackTrace) {
	// 	require('./ReporterQUnit.js').onError(message, stackTrace);
	// });

	// grunt.event.on("qunit.error.onError", function (message, stackTrace) {
	// 	require('./ReporterQUnit.js').onError(message, stackTrace);
	// });

	// grunt.event.on('qunit.log', function (result, actual, expected, message, source) {
	// 	if (!result) {
	// 		require('./ReporterQUnit.js').onError(message, source, result, actual, expected);
	// 	}
	// });

	// on watch events configure jshint:changed to only run on changed files
	var changedFiles = Object.create(null);
	var onChange = grunt.util._.debounce(function() {
		grunt.config("jshint.changed", Object.keys(changedFiles));
		changedFiles = Object.create(null);
	}, 200);
	grunt.event.on("watch", function(action, filepath, target) {
		var srcPath = filepath.slice(filepath.indexOf("ClientUI") + 9).replace(/\\/g,"/");
		if (action === "deleted") {
			grunt.file.delete("./dist/RELEASE/debug/" + srcPath);
		} else {
			grunt.config('copy.js.src', srcPath);	
			grunt.config("jscs.changed.src", srcPath);
		}
		if (target === "scripts") {
			changedFiles[filepath] = action;
			onChange();
		}
	});

	// Load node modules
	grunt.loadNpmTasks("grunt-contrib-jshint");
	grunt.loadNpmTasks("grunt-contrib-qunit");
	grunt.loadNpmTasks("grunt-jscs");
	grunt.loadNpmTasks("grunt-qunit-istanbul");
	grunt.loadNpmTasks("grunt-nodemailer");
	grunt.loadNpmTasks("grunt-contrib-clean");
	grunt.loadNpmTasks('grunt-contrib-watch');
	grunt.loadNpmTasks('grunt-contrib-copy');
	grunt.loadNpmTasks('grunt-contrib-cssmin');
	grunt.loadNpmTasks('grunt-contrib-concat');
	grunt.loadNpmTasks('grunt-contrib-uglify');
	grunt.loadNpmTasks('grunt-open');
	grunt.loadNpmTasks('grunt-text-replace');
	grunt.loadNpmTasks('grunt-http');
	grunt.loadNpmTasks('grunt-shell');
	
	// Create custom tasks
	grunt.task.registerTask("hint", "A sample task to run JSHINT", function(control) {
		//grunt.task.run("clean:jshint");
		if (!!control) {
			if (control.indexOf("grid-") >= 0) {
				control = control.indexOf("treegrid-") >= 0 ? "treegrid" : "grid";
			}
			grunt.config("jshint.all", grunt.file.readJSON('config/' + control + '/jshint.json').config);
			grunt.task.run("jshint:all");
			//grunt.task.run("open:jshint");
		} else {
			grunt.config("jshint.all", grunt.file.readJSON('config/all/jshint.json').config);
			grunt.task.run("jshint:all");
		}
	});
	grunt.task.registerTask("cs", "A sample task to run JSCS", function (control) {
		//grunt.task.run("clean:jscs");
		if (!!control) {
			if (control.indexOf("grid-") >= 0) {
				control = control.indexOf("treegrid-") >= 0 ? "treegrid" : "grid";
			}
			grunt.config("jscs.src", grunt.file.readJSON('config/' + control + '/jshint.json').config);
			grunt.task.run("jscs");
			//grunt.task.run("open:jscs");
		} else {
			grunt.config("jscs.src", grunt.file.readJSON('config/all/jshint.json').config);
			grunt.task.run("jscs");
		}
	});
	grunt.task.registerTask("test", "Task to run dev tests and generate coverage for a single control or for all of them.", function(control) {
		var i, matches, config,
			path = "",
			report = grunt.option('report');

		if (!control) {
			control = grunt.option('control');
		}

		if (!!control) {
			matches = control.split("-");
			if (matches.length > 1) {
				for (i = 0; i < matches.length; i++) {
					path += matches[i] + "/";
				}
				config = ["<%= config.devTestsDir %>/" + path + "**/*test*.htm*"];
			} else {
				config = grunt.file.readJSON('config/' + control + '/tests.json').config;
			}
		} else {
			config = grunt.file.readJSON('config/all/tests.json').config;
		}
		grunt.task.run("clean:tests");
		grunt.config("qunit.all", config);
		grunt.config("qunit.options.coverage.htmlReport", report !== undefined ? "coverage/reportHTML" : undefined);
		if (report !== undefined) {
			grunt.task.run("qunitReport:init");
		}
		grunt.task.run("qunit:all");
		if (report !== undefined) {
			grunt.task.run("qunitReport:finalize");
		}
	});
	// grunt.task.registerTask("qunitReport", "Write Qunit report to file", function(phase) {
	// 	var done;
	// 	if(phase === "finalize") {
	// 		done = this.async();
	// 	}
	// 	require('./ReporterQUnit.js').writeReport(phase, done);
	// });
	grunt.registerTask("coverage", ["test"]);
	grunt.task.registerTask("sendmail", "Send mail with jshint and tests results.", function () {
	    if (grunt.config("nodemailer.reportJSHint.options.subject").indexOf(config.currentBuildNumberPrefix) < 0 && grunt.config("nodemailer.reportJSHint.options.subject").indexOf(config.currentBuildNumberPrefixCI) < 0) {
			return;
		}
		if(grunt.file.exists("jshint/err")) {
			grunt.task.run("nodemailer:reportJSHint");
		}
		if (grunt.file.exists("jscs/err")) {
			grunt.task.run("nodemailer:reportJSCS");
		}
		if (grunt.file.exists("tests/err")) {
			grunt.task.run("nodemailer:reportQUnit");
		} else {
			// grunt.task.run("nodemailer:reportCoverage");
		}
	});
	grunt.task.registerTask("verify", "A sample task to run jshint, jscs, instrument files, run dev tests and produce coverage report.", function(control) {
	    if (!!control) {
	        grunt.task.run("hint:" + control, "cs:" + control, "test:" + control);
	    } else {
	    	grunt.task.run("hint", "jscs", "test");
		}
	});

	// Save a task with all initial copy targets:
	grunt.registerTask("copyFiles", Object.keys(grunt.config.getRaw("copy")).map(x => `copy:${x}`) );
	grunt.registerTask("concatFiles", function() {
		grunt.config("concat", require('./config/combined-files.js').concat);
		grunt.task.run("concat");
	});
	grunt.registerTask("cssMinFiles", function() {
		grunt.config("cssmin.trialModules.files", require('./config/combined-files.js').cssmin.trialModules);
		grunt.task.run("cssmin");
	});
	grunt.task.registerTask("build", "Combine output files and prepare output", function(version) {
		if (version) {
			buildVersion = version;
		}

		grunt.task.run("clean:build");
		grunt.task.run("copyFiles");
		grunt.task.run("concatFiles");
		grunt.task.run("copyFiles:dvJsDebug"); // Fixing Bug 259869:Ignite-UI debug files are not debug
		grunt.task.run("uglify");
		grunt.task.run("cssMinFiles");
	});
};
