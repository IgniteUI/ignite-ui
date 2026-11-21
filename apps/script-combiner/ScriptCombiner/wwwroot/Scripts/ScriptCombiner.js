// The script combiner page: widget selection, the list of files and the download. jQuery, jQuery UI (tabs, easing) and
// prettify come from the samples browser's all.js (Views/Shared/_Layout.cshtml). Which flavor (trial or licensed) and
// which versions the user gets is decided by the server; the page only shows it.
function ChangeStartHref(elem) {
    elem && elem.href ? elem.href = elem.href.replace('download/', '') : "";
}

$(document).ready(function () {
    function getAppRoot() {
        var root = $("#scAppData").data("app-root");
        return root ? root : "/";
    }

    function isTrial() {
        var trial = $("#IsTrial").val();
        return !trial || trial.toLowerCase() === "true";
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
        var filterWrap = $("div.filterWrap"), header = $("div.igw-main-header");
        if (!filterWrap.length || !header.length) {
            return;
        }
        var h = header.offset().top + header.height();
        var top = origPosition || filterWrap.offset().top;
        if (top <= h && filterWrap.css("position") !== "fixed") {
            filterWrap.addClass("js-fix-filter");
            origPosition = top;
        } else if (top >= h && filterWrap.css("position") === "fixed") {
            filterWrap.removeClass("js-fix-filter");
        }
    }

    function updateUserValue() {
        // format of val (userValue on server): ",#,#,#,...#,xxx:yy:zz:aa:ww", where
        // # - index of checked widget
        // xxx - name of theme
        // yy - locale
        // zz - t: trial, r: licensed (what the page shows; the server decides and ignores it)
        // aa - 0 (AMD, no longer offered)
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
        val += isTrial() ? "t:" : "r:";
        val += "0:";
        val += $("#UserVersion").val();
        $("#UserValue").val(val);
    }

    function updateFileList() {
        updateUserValue();
        var locale = $("#locale").val();

        $.get(getAppRoot() + "api/filelist", "userValue=" + encodeURIComponent($("#UserValue").val()), function (data) {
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

            $("#scriptsList>pre.lang-html").removeClass("prettyprinted").text(jss);

            var aspJsPath = "~/IgniteUI/js";
            var aspCssPath = "~/IgniteUI/css";
            var aspLocalePath = aspJsPath + "/modules/i18n";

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

            $("#aspnetList>pre.lang-cs").removeClass("prettyprinted").text(jss);

            if (window.prettyPrint) {
                prettyPrint();
            }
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
        span.text(span.attr(selected ? "unsellbl" : "sellbl"));
    }

    function selectAllChildren(span, parent) {
        var div = span[0], checked = span.attr("selstate") !== "true", childLabels;
        setAllChildrenLabelState(span, checked);
        if (parent !== null && parent !== undefined) {
            div = parent;
            childLabels = parent.find(".selectAllChildren");
            childLabels.each(function (index, element) {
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
            checkDependency(document.getElementById(dependencyIDs[i]));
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

    $(document).on("submit", '#formDownload', function () {
        // a version change posts the form too; that is not a download
        if (/:vchange$/.test($("#UserValue").val())) {
            return;
        }
        var version = $("#version option:selected").text().trim();
        var label = "IgniteUI Custom Build | " + (isTrial() ? "Trial" : "Licensed") + " | " + version;
        /* GTM code */
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
            "event": "trackGoal",
            "goalType": "Completed Download",
            "goalLabel": label + " | " + location.href
        });
    });
    $("#submit").click(function () {
        updateUserValue();
        $("#formDownload").submit();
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
    $(".widget").change(function () {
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
    });
    $(".selectAllChildren").click(function (evt) {
        // check all child widgets
        selectAllChildren($(this));
        // prevent automatic scroll-to-the-top
        evt.preventDefault();
        evt.stopPropagation();
    }).mousedown(function () {
        $(this).addClass("cssPressed");
        try {
            this.focus();
        } catch (ex) { }
        return false;
    }).mouseup(function () {
        $(this).removeClass("cssPressed");
    }).mouseover(function () {
        $(this).addClass("cssHover");
    }).mouseout(function () {
        $(this).removeClass("cssPressed").removeClass("cssHover");
    }).keydown(function (evt) {
        onKeydown(this, evt);
    });
    $("#locale").change(function () {
        updateFileList();
    });
    $("#theme").change(function () {
        updateFileList();
    });

    // A different version: post the page back with ":vchange" to get that version's widgets instead of a download.
    $("#version").change(function () {
        $("#UserVersion").val($(this).val());
        updateUserValue();
        $("#UserValue").val($("#UserValue").val() + ":vchange");
        $("#formDownload").submit();
    });

    if ($.fn.tabs) {
        $(".jq-ui-tabs").tabs();
    }
    if ($("#formDownload").length) {
        updateFileList();
    }
});
