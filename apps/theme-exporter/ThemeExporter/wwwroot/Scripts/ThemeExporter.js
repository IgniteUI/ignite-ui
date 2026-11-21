// The theme generator's pages (Views/ThemeExporter). jQuery and jQuery UI come from the samples browser's all.js,
// Bootstrap's dropdowns from Scripts/bootstrap.min.js. Nothing is kept on the server between steps: the customize,
// preview and upload pages carry the visitor's variables in #themeForm and post them with each step.
(function ($) {
    "use strict";

    var app = $("#themeExporterApp"),
        root = app.data("app-root") || "/";

    // The preview frames grow to their content.
    function fitFrame(frame) {
        try {
            frame.style.height = frame.contentWindow.document.body.scrollHeight + "px";
        } catch (e) { }
    }
    $("iframe.preview-frame").on("load", function () {
        fitFrame(this);
        $(this).parent().removeClass("preview-loading").css("background", "");
        $(".thumbnail").css("opacity", "");
    });
    $(window).on("resize", function () {
        $("iframe.preview-frame").each(function () { fitFrame(this); });
    });

    // Buttons that go somewhere.
    $(document).on("click", "[data-href]", function () {
        location.href = $(this).data("href");
    });

    // ----- The start page: switching themes in place -----
    var start = $("#startPage");
    if (start.length) {
        var current = start.data("theme"),
            frame = $("#iframeContainer");

        var select = function (theme) {
            current = theme;
            $("#themeContainer .thumbnail").removeClass("active").css("opacity", "");
            var link = $("#themeContainer .thumbnail[data-theme='" + theme + "']").addClass("active").css("opacity", "0.3");
            $("#iframeDivContainer").addClass("preview-loading").css("background", "url('" + root + "Content/loader-large.gif') no-repeat center 40px");
            $("#themeNameHeader").text(theme);
            $("a[data-starter-kind]").each(function () {
                this.href = root + "theme/download?theme=" + encodeURIComponent(theme) + "&kind=" + $(this).data("starter-kind");
            });
            frame.attr("src", root + "theme/widgets?theme=" + encodeURIComponent(theme));
            document.title = theme.charAt(0).toUpperCase() + theme.substr(1) + " - " + start.data("title-suffix");
            if (window.history && history.replaceState) {
                history.replaceState(null, "", link.attr("href"));
            }
        };

        $("#themeContainer").on("click", ".thumbnail[data-theme]", function (evt) {
            evt.preventDefault();
            select($(this).data("theme"));
        });
        $(document).on("click", "#customizeButton", function () {
            location.href = root + "theme/customize?theme=" + encodeURIComponent(current);
        });
    }

    // ----- Pages with variables: customize, preview, upload result -----
    var form = $("#themeForm");

    // The customize page's inputs as a variables file, in the format LessVariables reads.
    function lessFromInputs() {
        var less = "";
        $(".customize-sections").each(function () {
            var section = $(this);
            less += "//== " + section.data("section") + "\r\n";
            less += "//## " + section.data("description") + "\r\n";
            section.find("input[data-name]").each(function () {
                less += $(this).data("name") + ": " + this.value + ";\r\n";
            });
            less += "\r\n";
        });
        return less;
    }

    function post(action, kind) {
        if ($(".customize-sections").length) {
            form.find("[name='lessContent']").val(lessFromInputs());
        }
        form.find("[name='kind']").val(kind || "");
        form.attr("action", root + action);
        form.trigger("submit");
    }

    if (form.length) {
        $(document).on("click", "[data-post]", function () {
            post($(this).data("post"));
        });
        $(document).on("click", "a[data-download-kind]", function (evt) {
            evt.preventDefault();
            post("theme/download", $(this).data("download-kind"));
        });
    }

    // Customize: the sections open and close; "Reset to defaults" goes back to the theme's variables, or an uploaded
    // file's.
    $(".var-expander").on("click", function () {
        $(this).closest(".customize-sections").toggleClass("section-expanded");
    });
    $("#resetButton").on("click", function () {
        var button = $(this);
        button.prop("disabled", true);
        if (button.data("custom") === true || button.data("custom") === "true") {
            form.find("[name='lessContent']").val(form.find("[name='originalContent']").val());
            form.find("[name='kind']").val("");
            form.attr("action", root + "theme/customize");
            form.trigger("submit");
        } else {
            location.href = root + "theme/customize?theme=" + encodeURIComponent(button.data("theme"));
        }
    });

    // Preview: the variables are posted into the frame.
    $("#previewForm").trigger("submit");

    // Upload: choosing the file sends it.
    $("input[type='file'][data-autosubmit]").on("change", function () {
        if (this.files && this.files.length) {
            $(this).closest("form").trigger("submit");
        }
    });
})(jQuery);
