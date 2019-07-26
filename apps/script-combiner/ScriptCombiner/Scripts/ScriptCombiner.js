function ChangeStartHref(elem) {
    elem && elem.href ? elem.href = elem.href.replace('download/', '') : "";
}

$(document).ready(function () {
	//var trialCDNLinks = getTrialCDN();	

    function getAppRoot() {
        var root,
            defaultRoot = "/",
            $scAppData = $("#scAppData");
        
        if ($scAppData === null)
            return defaultRoot;

        root = $scAppData.data("app-root");

        return root !== null ? root : defaultRoot;
    }

	$(window).scroll(function () {
		updateWidgetOptionsListPosition();
		if ($(this).scrollTop() > 10) {
			$('#back-to-top').fadeIn();
		} else {
			$('#back-to-top').fadeOut();
		}
	});

	$(document).on('click', '#back-to-top', function (e) {
		e.preventDefault();
		$('body,html').animate({
			scrollTop: 0
		}, 1000, 'easeInOutQuint');
	});

	var origPosition;
	function updateWidgetOptionsListPosition() {
		var filterWrap = $("div.filterWrap");
		//var topPosition = $("div.igw-main-header").position().top + $("div.igw-main-header").height();
		var h = $("div.igw-main-header").offset().top + $("div.igw-main-header").height();
		var top = origPosition || filterWrap.offset().top;
		if (top <= h && filterWrap.css("position") !== "fixed") {
			//filterWrap.css("position", "fixed").css("top", topPosition);
			filterWrap.addClass("js-fix-filter");
			origPosition = top;
		} else if(top >= h && filterWrap.css("position") === "fixed" ){
			//filterWrap.css("position", "relative").css("top", 0);
			filterWrap.removeClass("js-fix-filter");
		}
	}

    function updateUserValue() {
        // format of val (userValue on server): ",#,#,#,...#,xxx:yy:zz:ww", where
        // # - index of checked widget
        // xxx - name of theme
        // yy - locale
        // zz - amd: AMD is on, 0: AMD is off
        // ww - user version
        var val = "", i = -1, index, checkBoxes = $(".widget"), len = checkBoxes.length;
        // append indexes of checked widgets
        while (++i < len) {
            index = checkBoxes[i].checked ? checkBoxes[i].className : null;
            if (index) {
                if (!val) {
                    val = ",";
                }
                val += index.replace(/[^0-9]/g, '') + ",";
            }
        }
        val += $("#theme").val() + ":";
        val += $("#locale").val() + ":";
        var trial = $("#IsTrial").val();
        val += !trial || trial.toLowerCase() === "true" ? "t:" : "r:";
        val += "0:";
        val += $("#UserVersion").val();
        $("#UserValue").val(val);

    }
    function updateFileList() {
        updateUserValue();
        var locale = $("#locale").val();

        $.get("download/api/filelist", "userValue=" + encodeURIComponent($("#UserValue").val()), function (data) {
            var container = $("#scriptsList>pre.lang-html");
            container.removeClass("prettyprinted");

            var jsPath = "./igniteui/js";
            var cssPath = "./igniteui/css";
            var localePath = jsPath + "/modules/i18n";

            var jss = "";
            for (var i = 0; i < data.Css.length; i++) {
                jss += "<link rel=\"stylesheet\" type=\"text/css\" href=\"";
                jss += data.Css[i].replace("$path$", cssPath);
                jss += "\"/>\r\n";
            }

            if (jss.length > 0)
                jss += "\r\n";

            for (var i = 0; i < data.Scripts.length; i++) {
                jss += "<script type=\"text/javascript\" src=\"";
                var s = data.Scripts[i].replace("$path$", jsPath);
                if (locale != "en") {
                    s = s.replace("$localePath$", localePath).replace("$locale$", locale).replace("$regional$", locale);
                }
                jss += s;
                jss += "\"></script>\r\n";
            }

            $("#scriptsList>pre.lang-html").text(jss);

            var aspJsPath = "~/IgniteUI/js";
            var aspCssPath = "~/IgniteUI/css";
            var aspLocalePath = aspJsPath + "/modules/i18n";

            container = $("#aspnetList>pre.lang-cs");
            container.removeClass("prettyprinted");

            jss = "";
            if (data.Css && data.Css.length > 0) {
                jss += "bundles.Add(new StyleBundle(\"~/bundles/css\").Include(\r\n";
                for (var i = 0; i < data.Css.length; i++) {
                    jss += "    \"";
                    jss += data.Css[i].replace("$path$", aspCssPath);
                    jss += "\"" + (i == data.Css.length - 1 ? "));" : ",");
                    jss += "\r\n";
                }
                if (jss.length > 0)
                    jss += "\r\n";
            }

            if (data.Scripts && data.Scripts.length > 0) {
                jss += "bundles.Add(new ScriptBundle(\"~/bundles/js\").Include(\r\n";
                for (var i = 0; i < data.Scripts.length; i++) {
                    jss += "    \"";
                    var s = data.Scripts[i].replace("$path$", aspJsPath);
                    if (locale != "en") {
                        s = s.replace("$localePath$", aspLocalePath).replace("$locale$", locale).replace("$regional$", locale);
                    }
                    jss += s;
                    jss += "\"" + (i == data.Scripts.length - 1 ? "));" : ",");
                    jss += "\r\n";
                }
            }

            $("#aspnetList>pre.lang-cs").text(jss);

            prettyPrint();
        });
    }
    function checkOrUncheckAll(val) {
        var checkBoxes = $(".widget"), i = checkBoxes.length;
        while (i-- > 0) {
            checkBoxes[i].checked = val;
        }
        var labels = $(".selectAllChildren,.js-selectAllPerGroup");
        i = labels.length;
        while (i-- > 0) {
            setAllChildrenLabelState($(labels[i]), val);
        }
        updateFileList();
    }
    function setAllChildrenLabelState(span, selected) {
        span.attr("selstate", selected ? "true" : "false");
        span.html(span.attr(selected ? "unsellbl" : "sellbl"));
	 }
    function selectAllChildren(span, parent) {
        var div = span[0], checked = span.attr("selstate") !== "true", childLabels;
        setAllChildrenLabelState(span, checked);
        if (parent !== null && parent !== undefined) {
            div = parent;
            childLabels = parent.find(".selectAllChildren");
            childLabels.each(function(index, element) {
                setAllChildrenLabelState($(element), checked);
            });
        } else {
            while (div && div.className.indexOf("childWidgetsContainer") === -1) {
                div = div.parentNode;
            }
        }
        if (!div) {
            return;
        }
        var inputs = $(div).find(".widget"), i = inputs.length;
        while (i-- > 0) {
            inputs[i].checked = checked;
            if (checked) {
                checkDependency(inputs[i]);
            }
        }
        updateFileList();
    }
    function checkDependency(input) {
        if (!input) {
            return;
        }
        if (!input.checked) {
            input.checked = true;
        }
        var dependencyIDs = $(input).attr("dp_ids");
        dependencyIDs = dependencyIDs ? dependencyIDs.split(",") : null;
        var i = dependencyIDs ? dependencyIDs.length : 0;
        while (i-- > 0) {
            checkDependency($("#" + dependencyIDs[i])[0]);
        }
    }
    function onKeydown(elem, evt) {
        var key = evt.keyCode;
        if (key === 13 || key === 32) {
            evt.preventDefault();
            evt.stopPropagation();
            elem.click();
        }
    }
    function doSubmit() {
       $("form").submit();
    }
    $(document).on("submit", '#formDownload', function () {
        var version = $("#version option:selected").text().trim();
        var label = "IgniteUI Custom Build | ";
    	label += version.length > 6 ? "Trial" : "Licensed";
    	label += " | " + version;
        /* GTM code */
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
            "event": "trackGoal",
            "goalType": "Completed Download",
            "goalLabel": label + " | https://www.igniteui.com/download"
        });

    });
    $("#submit").click(function (evt) {
    	updateUserValue();
    	$("form").submit();
    });
    $("#mobileDesktop").click(function (evt) {
        var mobile = $("#IsMobile").val().toLowerCase() === "true";
        // set flag to server that postback happened because of mobile/deskop change
        var trial = $("#IsTrial").val();
        var val = "mobile";
        val += (trial && trial.toLowerCase() === "true" ? ":t:" : ":r:");
        val += $("#UserVersion").val();
        $("#UserValue").val(val);
        $("#IsMobile").val(!mobile);
        UpdateIsTrial();
        doSubmit();
    }).mousedown(function (evt) {
        $(this).addClass("cssPressed");
        return false;
    }).mouseup(function (evt) {
        $(this).removeClass("cssPressed");
    }).mouseover(function (evt) {
        $(this).addClass("cssHover");
    }).mouseout(function (evt) {
        $(this).removeClass("cssPressed").removeClass("cssHover");
    }).keydown(function (evt) {
        onKeydown(this, evt);
    });
    $("#reset").click(function (evt) {
        checkOrUncheckAll(false);
		evt.preventDefault();
		evt.stopPropagation();
    });
    $("#selectAll").click(function (evt) {
        checkOrUncheckAll(true);
		evt.preventDefault();
		evt.stopPropagation();
    });
    $(".widget").change(function (evt) {
        // check all dependent widgets
        if (this.checked) {
            checkDependency(this);
        }
        updateFileList();
        // ensure that checkbox gets focus under Chrome (to continue with tab-key)
        try {
            this.focus();
        } catch (ex) { }
    }).keydown(function (evt) {
        onKeydown(this, evt);
    });
    $(".js-selectAllPerGroup").click(function (evt) {
        // check all child widgets from control group
        selectAllChildren($(this), $(this).parent().next(".js-parentGroup"));
        // prevent automatic scroll-to-the-top
        evt.preventDefault();
        evt.stopPropagation();
    })
    $(".selectAllChildren").click(function (evt) {
        // check all child widgets
        selectAllChildren($(this));
    }).mousedown(function (evt) {
        $(this).addClass("cssPressed");
        try {
            this.focus();
        } catch (ex) { }
        return false;
    }).mouseup(function (evt) {
        $(this).removeClass("cssPressed");
    }).mouseover(function (evt) {
        $(this).addClass("cssHover");
    }).mouseout(function (evt) {
        $(this).removeClass("cssPressed").removeClass("cssHover");
    }).keydown(function (evt) {
        onKeydown(this, evt);
    }).click(function (evt) {
        // prevent automatic scroll-to-the-top
        evt.preventDefault();
        evt.stopPropagation();
    });
    $("#locale").change(function (evt) {
        updateFileList();
    });
    $("#theme").change(function (evt) {
        updateFileList();
    });

    // ***********************
    // ***** SIGN IN *********
    // ***********************

    // shared sign in elements
    var trialLink = $("#trialLink"),
        signInForm = $("#signInForm"),
        signInFields = $("#signInFields"),
        username = $("#username"),
        password = $("#password"),
        signInButton = $("#signInButton"),
        signInProgress = $("#signInProgress"),
        valMsg = $("#tryPassAgain"),
        verSelector = $("#version"),
        signOutLink = $("#signOutLink"),
        showHideDuration = 300;
    
    function UpdateIsTrial() {
    	verSelector = !verSelector ? $("#version") : verSelector;
    	if (!verSelector) return;

    	var trialText = verSelector.find(":selected").text();
    	var isTrial = trialText && trialText.toLowerCase().indexOf("trial") >= 0 ? "true" : "false";
    	$("#IsTrial").val(isTrial);
    }

	// update UserVersion: field which used on server and pass to server request-flag ":vchange" to update version, instead of returning ZIP
    verSelector.change(function () {
    	$("#UserVersion").val($(this).val());
    	UpdateIsTrial();
    	updateUserValue(true);
    	$("#UserValue").val($("#UserValue").val() + ":vchange");
    	doSubmit();
    });

    var currVer = $("#currentTrialVersion"), currentTrialVersion, currentTrialVersionOption;
    if (currVer) {
        currVer = currVer.val().split('|');
        currentTrialVersion = {
            VersionNumber: currVer[1],
            Description: currVer[0]
        };
    }
    currentTrialVersionOption = $("#version option:first");

    function hideThingy(el) {
        el.addClass("hideThingy").removeClass("showThingy");
    }

    function showThingy(el) {
        el.addClass("showThingy").removeClass("hideThingy");
    }

    function swapContent(elToHide, elToShow) {
        hideThingy(elToHide);
        showThingy(elToShow);
    }

    function toggleSignIn(username) {
        // update username
        $(".signedInUsername").html(username);
        $("#signInContent").toggleClass("hideThingy").toggleClass("showThingy");
        $("#signedInContent").toggleClass("hideThingy").toggleClass("showThingy");
    }

    function updateUserLicensedVersions(versions)
    {
        verSelector.empty();
        verSelector.append(currentTrialVersionOption); // default to just trial
        // set trial version: it is passed to server by updateUserValue
        if (versions) {
        	var currentVersion = $("#UserVersion").val();
        	$.each(versions, function (i, v) {
        		if (v.VersionNumber === currentTrialVersion.VersionNumber) {
        			currentTrialVersionOption.remove(); // they don't need the trial option if they have it licensed
        		}
        		// set release version: it is passed to server by updateUserValue
        		//$("#IsTrial").val("false");
        		var opt = $('<option>').text(v.Description).attr('value', v.VersionNumber);
        		// select item with current version of user
        		if (v.VersionNumber === currentVersion) {
        			opt.attr("selected", "selected");
        		}
        		verSelector.append(opt);
        	});
        }
        else if(currentTrialVersion)
        	$("#UserVersion").val(currentTrialVersion.VersionNumber);
    }

    function toggleCDNLinks(cdnLinks) {
        // update cdnLinks
    	//cdnLinks = cdnLinks ? cdnLinks : trialCDNLinks;
    	if (cdnLinks) {
    		var cdnLinksElem = $("#scriptcombinerIdFullHtml .prettyprint");
    		cdnLinksElem ? cdnLinksElem.html(cdnLinks) : "";
    	}
    }

    function GetCDNFromCookie() {
        if (verSelector) {
            var version = verSelector.val();
            var isMobile = $("#IsMobile").val().toLowerCase() === "true" ? "mobile" : "desktop";
            version = version + isMobile;

            var cdnLinks = $.cookie('ignite-ui-cdnLinks');
            cdnLinks = JSON.parse(cdnLinks);
            cdnLinks = cdnLinks ? cdnLinks[version] : null;
            return cdnLinks;
        }
    }

    function getTrialCDN() {
    	var currentTrialCDNElem = $("#CurrentTrialCDNs");
    	return currentTrialCDNElem ? currentTrialCDNElem.val() : "";
    }

    function setCookie(username, versions, cdnLinks) {
        $.cookie('ignite-ui-downloader-username', username, 14);
        $.cookie('ignite-ui-versions', JSON.stringify(versions), 14); 
        $.cookie('ignite-ui-cdnLinks', JSON.stringify(cdnLinks), 14); // set cookie to expire in 14 days
	}

    function clearCookie() {
        $.removeCookie('ignite-ui-downloader-username');
        $.removeCookie('ignite-ui-versions');
        $.removeCookie('ignite-ui-cdnLinks');
    }

    function checkCookie() {
        var username = $.cookie('ignite-ui-downloader-username'),
            versions = $.cookie('ignite-ui-versions');            

        try {            
            if (username && versions) {
                versions = JSON.parse(versions);
                toggleSignIn(username);
                updateUserLicensedVersions(versions);
                toggleCDNLinks(GetCDNFromCookie());
                UpdateIsTrial();
                $("#UserNameValue").val(username);
            }
        } catch (e) {
            if (window.console && window.console.log) {
                window.console.log("Could not parse/load cookies.");
            }
        }
    }

    function checkLogin(e) {
        var authenticated = false, newPass = null, appRoot = getAppRoot();
        if (username.val() === "" || password.val() == "") {
            e.preventDefault();
            return;
        }

        swapContent(signInFields, signInProgress);
        $.ajax({
            type: 'POST',
            url: appRoot + "api/licensedversions/getforuser",
            dataType: "json",
            data: { Username: username.val(), Password: password.val() },
            error: function (jqXhr, status, errorThrown) {
                swapContent(signInProgress, $("#signInError"));
                if (window.console && window.console.log) {
                    window.console.log("Could not communicate with server. Status: " + status + "; Error: " + errorThrown);
                }
            },
            success: function (userData, status, jqXhr) {
                if (!userData.AuthenticationSuccess) {
                    swapContent(signInProgress, signInFields);
                    if (password) { // highlight the password & focus on it with error message
                        if (password.hasClass("invalidPassword")) {
                            // simply resetting the class won't replay the animation
                            // you have to replace the node you want to animate again
                            newPass = password.clone();
                            password.removeClass("invalidPassword");
                            password.replaceWith(newPass);
                            password = newPass;
                        }
                        password.addClass("invalidPassword");
                        password.focus();
                        if (valMsg) valMsg.fadeIn(showHideDuration);
                    }
                }
                else // authenticated
                {
                    if (valMsg) valMsg.fadeOut(showHideDuration);
                    swapContent(signInProgress, $("#signInSuccess"));
                    setTimeout(function () {
                        if (signInForm) signInForm.fadeOut(showHideDuration);
                        toggleSignIn(username.val()); // maybe should return friendly name for status..
                        updateUserLicensedVersions(userData.Versions);

                        var version = verSelector.val();
                        var isMobile = $("#IsMobile").val().toLowerCase() === "true"? "mobile" : "desktop";
                        version = version + isMobile;
                        if(userData.CDNLinks && verSelector && userData.CDNLinks.hasOwnProperty(version))
                            toggleCDNLinks(userData.CDNLinks[version]);
                        $("#UserNameValue").val(username.val());
                        $("#AuthSerializedCdnCode").val(JSON.stringify(userData.CDNLinks));
                        UpdateIsTrial();
                        setCookie(username.val(), userData.Versions, userData.CDNLinks); // so they don't have to keep signing in
                    }, 2000);
                }
            }
        });

        if (e) e.preventDefault();
    }

    function resetSignIn() {
        hideThingy(signInProgress);
        hideThingy($("#signInError"));
        hideThingy($("#signInSuccess"));
        if (valMsg) valMsg.hide();
        password.removeClass("invalidPassword");
        username.val("");
        password.val("");
        signInButton.attr("disabled", "disabled");
        showThingy(signInFields);
        signInForm
            .css("top", trialLink.offset().top + trialLink.height())
            .css("left", trialLink.offset().left + trialLink.width() - signInForm.width() -
                signInForm.cssNumber("padding-right") - signInForm.cssNumber("padding-left") -
                signInForm.cssNumber("margin-right") - signInForm.cssNumber("margin-left"));
    }

    jQuery.fn.cssNumber = function (prop) {
        var v = parseInt(this.css(prop), 10);
        return isNaN(v) ? 0 : v;
    };

    function clickOutsideSignIn(e) {
        if ($(e.target).parents().index(signInForm) == -1) {
            signInForm.fadeOut(showHideDuration);
            $("body").unbind("mouseup");
        }
    }

    function checkEnableSignInButton (e) {
        if (username.val() !== "" && password.val() !== "")
            signInButton.removeAttr("disabled");
        else
            signInButton.attr("disabled", "disabled");
    }

    // Sign In Event Hooks
    trialLink.click(function (e) {
        if (signInForm && trialLink) {
            resetSignIn();
            signInForm.fadeIn(showHideDuration);
            username? username.focus(): "";
            $("body").mouseup(clickOutsideSignIn);
        }
        e.preventDefault();
    });
    signOutLink.click(function (e) {
        clearCookie();
        toggleSignIn();
        updateUserLicensedVersions(); // reset to trial only
        toggleCDNLinks();
        $("#UserValue").val("");
        $("#AuthSerializedCdnCode").val("");
        UpdateIsTrial();
        doSubmit();
        //e.preventDefault();
    });
    $("#signInButton").click(checkLogin);
    $("#signInCancel").click(function (e) {
        if (signInForm) signInForm.fadeOut(showHideDuration);
        $("body").unbind("mouseup");
        e.preventDefault();
    });
    $("#fullProductDownloadButton").click(function (e) {
        e.preventDefault();
        var newUrl = $("#fullProductDownloadButton").data("url");
        if (newUrl)
            location.href = newUrl;
    });
    username.keyup(checkEnableSignInButton);
    password.keyup(checkEnableSignInButton);

    // see if previously authenticated and load accordingly
    checkCookie();

    // ***********************
    // ***** END SIGN IN *****
    // ***********************

});