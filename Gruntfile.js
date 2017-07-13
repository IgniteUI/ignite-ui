var config = {
	scripts: "../../Source/ClientUI/js/**/*.js",
	scriptsDir: "../../Source/ClientUI/js",
	modulesDir: "../../Source/ClientUI/js/modules",
	mobileScripts: "../../Source/MobileUI/js/**/*.js",
	mobileScriptsDir: "../../Source/MobileUI/js/modules",
	extensions: "../../Source/ClientUI/js/extensions/**/*.js",
	extensionsDir: "../../Source/ClientUI/js/extensions",
	devTests: "../../Tests/DEV/**/*test*.htm*",
	devTestsDir: "../../Tests/DEV",
	excelTestsDir: "../../../../XPlatform/2017.1/Source/Excel.JS/UnitTests/bin/scripts",
	excelFilesDir: "../../../../XPlatform/2017.1/Source/Excel.JS/bin/scripts",
	translatorDir: "../../../../Common/Translator/v02/Source/bin/build",
	currentBuildNumberPrefix: "17.1.20171.",
	currentBuildNumberPrefixCI: "2017.1",
	sourceDir: "../../Source/ClientUI/",
	ossDir: "C:/oss/ignite-ui/src"
};

module.exports = function (grunt) {
	grunt.initConfig({
		config: config,
		pkg: grunt.file.readJSON("package.json"),
		jshint: {
			all: grunt.file.readJSON('config/all/jshint.json').config,
			options: {
				node: true,
				browser: true,
				esnext: true,
				bitwise: true,
				camelcase: true,
				curly: true,
				eqeqeq: true,
				immed: true,
				indent: 4,
				latedef: true,
				newcap: true,
				noarg: true,
				regexp: true,
				undef: true,
				unused: true,
				trailing: true,
				smarttabs: true,
				jquery: true,
				laxbreak: true,
				// loopfunc: true,
				// quotmark: "double",
				globals: {},
				reporter: "ReporterJSHint.js",
				reporterOutput: "jshint/report.html",
				predef: [ "jQuery", "define", "window", "document", "setTimeout" ]
			},
			changed: {}
		},
		jscs:
		{
			src: grunt.file.readJSON('config/all/jshint.json').config,
			options: {
				config: ".jscsrc",
				reporter: "ReporterJSCS.js",
				reporterOutput: "jscs/report.html",
				force: true,
				maxErrors: null
			}
		},
		qunit: {
			all: ["<%= config.devTests%>"],
			options: {
				force: true,
				timeout: 180000,
				"--web-security": "no",
				coverage: {
					src: grunt.file.readJSON('config/all/instrument.json').config,
					instrumentedFiles: "instrumentedFiles",
					htmlReport: "tests/coverageReport",
					jsonSummaryReport: "tests/coverageReportJSON",
					disposeCollector: true,
					reportOnFail: true,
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
			coverage: {
				files: [
				  { expand: true, src: ['Source/**'], dest: 'tests/coverageReport/', filter: 'isFile' },
				]
			},
			syncFiles: {
				files: [
					{
						expand: true,
						cwd: "<%= config.ossDir %>",
						src: ['**'],
						dest: "<%= config.sourceDir %>"
					}
				]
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
					from: '../bower_components/',
					to: '../Builds/JavaScript/bower_components/'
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
						email: "IKosharov@infragistics.com",
						name: "Vankata"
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
						return JSON.stringify(grunt.file.readJSON('./jshint/report.json'));
					},
					callback: function (err, response, body) {
						if (err) {
							console.log("JSHint report was not send to the Product Metrics Service. \n Error: " + err + "\n Response: " + response + "\n Body: " + body);
						}
					}
				},
				dest: './jshint/apiJshintResponse.json'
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
						return JSON.stringify(grunt.file.readJSON('./tests/qunitReport.json'));
					},
					callback: function (err, response, body) {
						if (err) {
							console.log("QUnit report was not send to the Product Metrics Service. \n Error: " + err + "\n Response: " + response + "\n Body: " + body);
						}
					}
				},
				dest: './tests/apiQunitResponse.json'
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

						coverageReport = grunt.file.readJSON('./tests/coverageReportJSON/coverage-summary.json');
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
				dest: './tests/apiCoverageResponse.json'
			}
		},
		clean: {
			all: ["bower_components", "tests", "jshint", "jscs", "temp", "Source"],
			results: ["tests", "jshint", "jscs", "Source"],
			jshint: ["jshint"],
			jscs: ["jscs"],
			tests: ["tests", "Source"],
			coverageTemp: ["Source"],
			temp: ["instrumentedFiles"]
		},
		watch: {
			scripts: {
				files: [
					"<%= config.scripts %>", "<%= config.mobileScripts %>",
					"../../../2014.1/Source/ClientUI/js/**/*.js", "../../../2014.1/Source/MobileUI/js/**/*.js",
					"../../../2013.2/Source/ClientUI/js/**/*.js", "../../../2013.2/Source/MobileUI/js/**/*.js"
				],
				tasks: ["jshint:changed"], // tell it to use the "changed" jshint config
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
	    }
		
		// concat: {
			// options: {
				// separator: ";"
			// },
			// dist: {
				// src: ["<%= config.modulesDir %>/*.js"],
				// dest: "dist/<%= pkg.name %>.js"
			// }
		// },

		// uglify: {
			// options: {
				// banner: "/*! <%= pkg.name %> <%= grunt.template.today('dd-mm-yyyy') %> */\n",
				// report: "min"
			// },
			// dist: {
				// files: {
					// "dist/<%= pkg.name %>.min.js": ["<%= concat.dist.dest %>"]
				// }
			// }
		// }
	});

	// Event handling
	grunt.event.on("qunit.moduleStart", function (name) {
		require('./ReporterQUnit.js').initModule(name);
	});
	grunt.event.on("qunit.moduleDone", function(name, failed, passed, total) {
		require('./ReporterQUnit.js').endModule(name, failed, passed, total);
	});

	grunt.event.on("qunit.done", function(failed, passed, total, runtime) {
		require('./ReporterQUnit.js').endTest(failed, passed, total, runtime);
	});
	
	grunt.event.on("qunit.error.onError", function (message, stackTrace) {
		require('./ReporterQUnit.js').onError(message, stackTrace);
	});
	
	grunt.event.on("qunit.fail", function (message, stackTrace) {
		require('./ReporterQUnit.js').onError(message, stackTrace);
	});

	grunt.event.on("qunit.fail.timeout", function () {
		require('./ReporterQUnit.js').onError("Timeout due to wrong references: Qunit and all other external references should reference files in Bower folder. The IgniteUI files should reference Source folder; ");
	});

	grunt.event.on("qunit.error", function (message, stackTrace) {
		require('./ReporterQUnit.js').onError(message, stackTrace);
	});

	grunt.event.on("qunit.error.onError", function (message, stackTrace) {
		require('./ReporterQUnit.js').onError(message, stackTrace);
	});

	grunt.event.on('qunit.log', function (result, actual, expected, message, source) {
		if (!result) {
			require('./ReporterQUnit.js').onError(message, source, result, actual, expected);
		}
	});

	// on watch events configure jshint:changed to only run on changed files
	var changedFiles = Object.create(null);
	var onChange = grunt.util._.debounce(function() {
		grunt.config("jshint.changed", Object.keys(changedFiles));
		changedFiles = Object.create(null);
	}, 200);
	grunt.event.on("watch", function(action, filepath, target) {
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
	grunt.loadNpmTasks('grunt-open');
	grunt.loadNpmTasks('grunt-text-replace');
	grunt.loadNpmTasks('grunt-http');
	grunt.loadNpmTasks('grunt-shell');
	grunt.option("force", true ); // Continue grunt task execution on error
	
	// Create custom tasks
	grunt.task.registerTask("hint", "A sample task to run JSHINT", function(control) {
		grunt.task.run("clean:jshint");
		if (!!control) {
			if (control.indexOf("grid-") >= 0) {
				control = control.indexOf("treegrid-") >= 0 ? "treegrid" : "grid";
			}
			grunt.config("jshint.all", grunt.file.readJSON('config/' + control + '/jshint.json').config);
			grunt.task.run("jshint:all");
			grunt.task.run("open:jshint");
		} else {
			grunt.config("jshint.all", grunt.file.readJSON('config/all/jshint.json').config);
			grunt.task.run("jshint:all");
		}
	});
	grunt.task.registerTask("cs", "A sample task to run JSCS", function (control) {
		grunt.task.run("clean:jscs");
		if (!!control) {
			if (control.indexOf("grid-") >= 0) {
				control = control.indexOf("treegrid-") >= 0 ? "treegrid" : "grid";
			}
			grunt.config("jscs.src", grunt.file.readJSON('config/' + control + '/jshint.json').config);
			grunt.task.run("jscs");
			grunt.task.run("open:jscs");
		} else {
			grunt.config("jscs.src", grunt.file.readJSON('config/all/jshint.json').config);
			grunt.task.run("jscs");
		}
	});
	grunt.task.registerTask("test", "A sample task to run dev tests and coverage for a single control or for all of them.", function(control) {
		var controlFeature, matches, path = "";
		grunt.task.run("clean:tests");
		if(!!control) {
			matches = control.split("-");
			if (matches.length > 1) {
				for (i = 0; i < matches.length; i++) {
					path += matches[i] + "/";
				}
				grunt.config("qunit.all", ["<%= config.devTestsDir %>/" + path + "**/*test*.htm*"]);
			} else {
				grunt.config("qunit.all", grunt.file.readJSON('config/' + control + '/tests.json').config);
			}

			grunt.task.run("qunitReport:init");
			grunt.task.run("qunit:all");
			grunt.task.run("qunitReport:finalize");
			grunt.task.run("open:qunit");
			grunt.task.run("copy:coverage");
			try {
				var done = this.async();
				setTimeout(function () {
					if (grunt.file.exists("tests/coverageReport/index.html")) {
						grunt.task.run("open:coverage");
					}
					done();
				}, 5000);
				grunt.task.run("clean:coverageTemp");
			} catch (e) { }

		} else {
			grunt.config("qunit.all", grunt.file.readJSON('config/all/tests.json').config);
			// The next task is similar to qunit:all, in difference that the coverage results will be shown control by control
			// This is beacuse if a single test fails then the coverage is not shown at all.
			grunt.task.run("qunitReport:init");
			/*grunt.task.run("test:dv", "test:combo", "test:grid", 
							"test:dialog", "test:editors", "test:tree", "test:htmleditor",
							"test:rating", "test:splitter", "test:templating", "test:managers",
							"test:upload", "test:videoplayer", "test:mobile");*/
			grunt.task.run("qunit:all");
			grunt.task.run("qunitReport:finalize");
		}
	});
	grunt.task.registerTask("qunitReport", "Write Qunit report to file", function(phase) {
		var done;
		if(phase === "finalize") {
			done = this.async();
		}
		require('./ReporterQUnit.js').writeReport(phase, done);
	});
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
	grunt.task.registerTask("verify", "A sample task to run jshint, instrument files, dev tests and coverage.", function(control) {
		// grunt.task.run("clean:results");
	    if (!!control) {
	        if (control === "excel") {
	        	grunt.task.run("shell:startServer", "hint:" + control, "cs:" + control, "test:" + control, "shell:stopServer");
	        } else {
	        	grunt.task.run("hint:" + control, "cs:" + control, "replace:oss", "test:" + control);
	        }
	    } else {
	    	grunt.task.run("shell:startServer", "hint", "http:hint", "cs", "replace:oss", "test", "http:qunit", "http:coverage", "shell:stopServer", "sendmail"); // + config/all/tests.json --> One Report
		}
	});
	//grunt.registerTask("build", ["concat", "uglify"]);
};
