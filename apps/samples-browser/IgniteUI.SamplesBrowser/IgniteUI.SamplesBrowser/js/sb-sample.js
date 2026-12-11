/* BEGIN Sample Page */

// Returns the Icon name for the control on the current sample page
function GetControlIconName() {
	var locationPath = location && location.pathname ? location.pathname.split('/') : "";
	var controlIconName = locationPath && locationPath.length > 1 ? locationPath[locationPath.length - 2] : "";
	controlIconName = controlIconName ? "igsb-" + controlIconName.trim().replace(new RegExp("-", "g"), "") : "";
	return controlIconName;
}

// Adds the correct icon class name to the control-title on the current sample page and removes any old classes 
function SetControlIconClass() {
	var sampleControlIcon = $("#sampleControlIcon");
	var controlIconName = GetControlIconName();
	if (sampleControlIcon) {
		prevControlIconName && sampleControlIcon.hasClass(prevControlIconName) ? sampleControlIcon.removeClass(prevControlIconName) : "";
		controlIconName && controlIconName != "" ? sampleControlIcon.addClass(controlIconName) : "";
		prevControlIconName = controlIconName;
	}
}

// Store the js files on initial page load
function StoreInitScripts(scripts) {
	if (scripts) {
		var length = scripts.length;
		for (i = 0; i < length; i++) {
			var src = scripts[i].src;
			var href = scripts[i].href;
			if (src && src.indexOf('js-data') < 0)
				scriptsHash[src] = 1;
			else if (href)
				scriptsHash[href] = 1;
		}
	}
}

function StoreTags(source, tagName) {
	var tags = [];
	var headTags = source.filter(tagName);
	tags.push(headTags);
	var bodyTags = source.find(tagName);
	tags.push(bodyTags);

	return tags;
}

function loadSampleRequiredResources(newResources) {
	try {
		var startScript = $("#scriptMarker"), next;
		var i, result = "", isBetweenMarkers = false,
			scriptSrc, scriptSrcNoOrigin, re, resource;
		for(i = 0; i < newResources.length; i++) {
			if ($(newResources[i]).attr("id") === "endScriptMarker") {
				break;
			}
			if (isBetweenMarkers) {
				resource = $(newResources[i]).clone();
				if (resource[0].tagName !== "SCRIPT" || !resource[0].src) {
					result += jQuery("<p>").append(resource).html();
				} else if (!isLoaded(resource)) {
					scriptsHash[resource[0].src]= 1;
					result += jQuery("<p>").append(resource).html();
				}
			} else if ($(newResources[i]).attr("id") === "scriptMarker") {
				isBetweenMarkers = true;
			}
		}
		next = startScript.next();
		while(next.attr("id") !== "endScriptMarker") {
			if(next[0].tagName === "SCRIPT" && next.attr("src") === undefined
				|| next[0].tagName === "STYLE"
				|| next[0].tagName === "LINK"
				) {
				//remove all script and style tags without src
				next = next.next();
				next.prev().remove();
			} else {
				scriptSrc = next[0].src;
				scriptSrcNoOrigin = scriptSrc.replace(location.origin, "");
				//regexp matching a single script containing the resource into its attributes(src)
				//should match script with and without type="text/javascript" or other attributes
				re = new RegExp(("<script ([^<])*?" + scriptSrcNoOrigin + "([^<])*?><\/script>"));
				result = result.replace(re, "");

				next = next.next();
			}
		}
		//add what's left
		if (result !== "") {
			next.before(result);
		}
	}
	catch (ex) { }
}
function isLoaded(resource) {
	var src = resource[0].src;
	return scriptsHash.hasOwnProperty(src);
}

function FadeDialogDivs(remove) {
	var dialogDivIds = "", dialogs = document.getElementsByClassName("ui-igdialog");
	var count = dialogs.length;
	for (var i = 0; i < count; i++) {
		if (remove == true) {
			dialogDivIds += ",#" + dialogs[i].id;
			document.body.removeChild(dialogs[i]);
		}
		else {
			dialogs[i].id = "dialogDiv" + i;
			dialogDivIds += ",#" + dialogs[i].id;
		}
	}

	return dialogDivIds;
}

// Perform actions when dynamic loading of sample is complete
function OnLoadComplete() {
	SetSampleContainerWidth();
}

function ReloadContent(contents) {
	var themeCssUrl;
	if (contents) {
		themeCssUrl = jQuery("<p>").append(contents.scripts[0]).find("link#themeCssUrl").attr('href');
	}
	if ($("#themeCssUrl").attr('href') !== themeCssUrl) {
		// D.K. Change the theme href only if another theme should be loaded
		// and make sure the new theme is loaded, before proceeding the updating the content, because the charts are using the colors from the theme
		$("#themeCssUrl").replaceWith($('<link>', {
			rel:'stylesheet',
			id:'themeCssUrl',
			'href':themeCssUrl}).on("load", function() {
				UpdateContent(contents);
			}));
	} else {
		UpdateContent(contents);
	}
}

function UpdateContent(contents) {
	var htmlContent, noSrcScripts, bottomSection, ngApp;
	if (contents) {
		htmlContent = contents.htmlContent;
		bottomSection = contents.bottomSection;
		noSrcScripts = contents.scripts;
	}
	//D.P. Use children().remove() becuase .empty() has a bug in jQuery UI and will not properly destroy all widgets
	$('#sampleContainer').children().remove();
	if ($.connection && $.connection.hub) {
		$.connection.hub.stop();
	}

	// Replace sample content
	var elem, dialogDivIds = "";

	dialogDivIds = FadeDialogDivs(true);
	if (htmlContent) {

		// Load required scritps and styles if they were not loaded already (head tags only)
		loadSampleRequiredResources(noSrcScripts[0]);

		elem = $('#sampleContainer').show();
		$('#sampleContainer').html(htmlContent);

		//if the sample is with angular bootsrap it
		if (window.angular && angular.bootstrap &&
				$('#sampleContainer [ng-app]').length !== 0) {
			ngApp = $('#sampleContainer [ng-app]');
			angular.bootstrap(ngApp, [ngApp.attr('ng-app')]);
		}
	}

	if (elem) {
		elem.hide();
	}

	// Replace bottom section content
	$('#bottomSection').hide().html(bottomSection);
	prettyPrint();
	$('#detailsViewer').tabs({
		heightStyle: "fill"
	});
	$(".jq-ui-tabs").tabs({

	});

	$('#dvLoading').css("display", "none");
	$("#sampleContainer, #bottomSection").fadeIn(fadeInterval).promise().done(function () {
		OnLoadComplete();
	});

	SetMobileFeatures();

	// scroll to top
	sbCommon.scrollToTop();

	// update menu when new sample content changes page layout
	sbSideNav.updatePosition();
	sbSideNav.syncSidebarHeight();

	initSelectBehavior();
}

// Returns the url without the # or query parameters
function GetCleanURL(url) {
	var cleanUrl = null;
	if (url) {
		cleanUrl = url.split('#')[0].split("/?")[0].split("?")[0];
	}

	return cleanUrl;
}

$(document).ready(function () {
	lastUrl = window.location.href;

	// Store the js files on initial page load
	StoreInitScripts(document.scripts);

	// Bind to StateChange Event
	// History._ig_events_ - flag to ensure that events are used/attached only once
	if (History && History.Adapter && !History._ig_events_) {
		History.Adapter.bind(window, History._ig_events_ = 'statechange', historyChangeFunc = function (urlChanged) { // Note: We are using statechange instead of popstate
        	// prevent possible reload of same sample twice

        	if ($("#sample-title")[0].textContent !== undefined && $("#sample-title")[0].textContent.toLowerCase().indexOf("history.js") !== -1 && GetCleanURL(lastUrl) === GetCleanURL(location.href)) {
				return;
			}
			var State;
			if (urlChanged == true) {
				try {
					State = History.getStateById(History.getIdByUrl(window.location.href));
				} catch (ex) { }
			}
			if (!State)
				State = History.getState();
			try {
				if (State === null) return;

				var data = State.data;
				// avoid reloading the sample that is already shown
				if (lastUrl === window.location.href) {
					return;
				}
				lastUrl = window.location.href;
				if (document.title != State.title)
					document.title = State.title;

				var controlTitle = data && data.controlTitle ? data.controlTitle.trim() : "";

				var controlTitleElem = $("#control-title");
				controlTitleElem ? controlTitleElem.text(controlTitle) : "";

				SetControlIconClass();

				// Change keywords meta tag contents
				var keywordMeta = $('[name="keywords"]');
				if (keywordMeta && data.keywordContent)
					keywordMeta.attr("content", data.keywordContent);

				// Expand to current selected path
				sbSideNav.expandSampleGroup(window.location.pathname);

				MyAppUrlSettings.SampleContentURL = lastUrl;
				var fadedOut = false;
				hasLoaded = false;
				var htmlContent = null;
				var noSrcScripts = [];

				var sampleContents = {};
				var dialogDivIds = FadeDialogDivs(false);

				// For samples that take a long time to load, we need to display a loading image
				$('#dvLoading').css("display", "block");

				$("#sampleContainer, #bottomSection" + dialogDivIds).fadeOut(fadeInterval).promise().done(function () {
					fadedOut = true;
					if (hasLoaded == true)
						ReloadContent(sampleContents);
				});
				$.ajax({
					url: MyAppUrlSettings ? MyAppUrlSettings.SampleContentURL : "", type: "Get", dataType: 'html', cache: true,
					success: function (result) {
						if (!result) {
							return;
						}
						result = $($.trim(result));

						var newPageTitle = $(result).siblings("title") ?
							$(result).siblings("title").html() :
							$(result).find("title").html();
						document.title = newPageTitle;

						// Change sample description
						var sampleDesc = $("#sampleDescription");
						var newSampleDesc = result.find("#sampleDescription");

						// Change sample short description
						var sampleShortDesc = $("#sampleShortDescription");
						var newSampleShortDesc = result.find("#sampleShortDescription");

						//Change sample title
						var sampleTitle = $("#sample-title");
						var newSampleTitle = result.find("#sample-title").html();

						// Change control version to OSS or Full
						var controlVersion = $("#controlVersion");
						var newControlVersion = result.find("#controlVersion").html();
						var newControlVersionClass = result.find("#controlVersion").attr('class');

						/* OK 10/10/2013 154502 - changed this to look at and replace html instead of text, since description is not always pure text, but can contain links */
						newSampleDesc = newSampleDesc ? newSampleDesc.html() : "";
						sampleDesc ? sampleDesc.html(newSampleDesc) : "";

						newSampleShortDesc = newSampleShortDesc ? newSampleShortDesc.html() : "";
						sampleShortDesc ? sampleShortDesc.html(newSampleShortDesc) : "";

						sampleTitle ? sampleTitle.html(newSampleTitle) : "";

						controlVersion ? controlVersion.html(newControlVersion) : ""
						controlVersion.attr('class', newControlVersionClass);

						// Get sample content
						var mainDiv = result.find("#sampleContainer");
						htmlContent = mainDiv != null && mainDiv.length > 0 ? mainDiv.html() : "";

						// Get bottom section content
						var bottomDiv = result.find("#bottomSection");
						var bottomSection = bottomDiv != null && bottomDiv.length > 0 ? bottomDiv.html() : "";

						// Eval all unloaded <script>, <style> and <link> tags on the new page
						noSrcScripts = StoreTags(result, 'link[rel=stylesheet], style, script');

						sampleContents = {
							htmlContent: htmlContent,
							bottomSection: bottomSection,
							scripts: noSrcScripts
						};

						hasLoaded = true;

						// Replace contents
						if (fadedOut == true)
							ReloadContent(sampleContents);

						result.remove();
					}
				});
			}
			catch (exe) { }
		});
	}
});

/* END Sample Page */
