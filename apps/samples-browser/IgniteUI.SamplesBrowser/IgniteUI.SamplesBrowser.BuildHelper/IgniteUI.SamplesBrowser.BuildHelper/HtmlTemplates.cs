using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace IgniteUI.SamplesBrowser.BuildHelper
{
    static public class HtmlTemplates
    {
        public static string HelpUrlHtmlFormat = "<li><a href='http://help.infragistics.com/NetAdvantage/jQuery/2014.1/CLR4.0?page={1}.html' target='_blank'>" +
            "<img src='../images/helpnav/help.png' alt='{0} Help Documentation' /></a>" +
            "<p><a href='http://help.infragistics.com/NetAdvantage/jQuery/2014.1/CLR4.0?page={1}.html' target='_blank'>{0} Help Documentation</a></p></li>";

        public static string ForumUrlHtmlFormat = "<li><a href='http://www.infragistics.com/community/forums/{1}.aspx' target='_blank'>" +
          "<img src='../images/helpnav/forums.png' alt='{0} Forum' /></a>" +
          "<p><a href='http://www.infragistics.com/community/forums/{1}.aspx' target='_blank'>{0} Forum</a></p></li>";

        public static string ClientApiUrlHtmlFormat = "<li><a href='{1}' target='_blank'>"+
            "<img src='../images/helpnav/api.png' alt='{0} API Documentation' /></a>" +
            "<p><a href='{1}' target='_blank'>{0} API Documentation</a></p></li>";

        public static string HelpUrlHtmlFormatJa = "<li><a href='http://help.jp.infragistics.com/NetAdvantage/jQuery/2014.1/CLR4.0?page={1}.html' target='_blank'>" +
    "<img src='../images/helpnav/help.png' alt='{0} ヘルプ ドキュメント' /></a>" +
    "<p><a href='http://help.jp.infragistics.com/NetAdvantage/jQuery/2014.1/CLR4.0?page={1}.html' target='_blank'>{0} ヘルプ ドキュメント</a></p></li>";

        public static string ForumUrlHtmlFormatJa = "<li><a href='http://www.infragistics.com/community/forums/{1}.aspx' target='_blank'>" +
          "<img src='../images/helpnav/forums.png' alt='{0} フォーラム (英語)' /></a>" +
          "<p><a href='http://www.infragistics.com/community/forums/{1}.aspx' target='_blank'>{0} フォーラム (英語)</a></p></li>";

        public static string ClientApiUrlHtmlFormatJa = "<li><a href='{1}' target='_blank'>" +
            "<img src='../images/helpnav/api.png' alt='{0} API ドキュメント' /></a>" +
            "<p><a href='{1}' target='_blank'>{0} API ドキュメント</a></p></li>";

        public static string ServerRuntimeMessageRemote = "This sample <span class=\"ig-note-bold\">requires an internet connection</span> to work as expected.";
        public static string ServerRuntimeMessageHosted = "This sample <span class=\"ig-note-bold\">must be hosted on a web server</span> to work as expected.";
        public static string ServerRuntimeMessageHostedRemote = "This sample <span class=\"ig-note-bold\">must be hosted on a web server</span> and <span class=\"ig-note-bold\">requires an internet connection</span> to work as expected.";
        public static string ServerRuntimeMessageRemoteJa = "このサンプルは<span class=\"ig-note-bold\">インターネット接続</span>が必要です。";
        public static string ServerRuntimeMessageHostedJa = "このサンプルは <span class=\"ig-note-bold\">web サーバーでホストする</span>必要があります。";
        public static string ServerRuntimeMessageHostedRemoteJa = "このサンプルは <span class=\"ig-note-bold\">web サーバーでホスト</span>し、<span class=\"ig-note-bold\">インターネット接続</span>が必要です。";

        public static string ServerRuntimeMessageFormat = "<style>"+
            ".ig-note {background-color:#FFA54F;display:inline-block;margin-top:40px;padding:10px;border-radius:3px;font-family:\"'Segoe UI\",Arial,sans-serif;}"+
            ".ig-note-bold {font-weight:bold;}</style><div class=\"ig-note\">"+
            "<span class=\"ig-note-bold\">Note: </span>";

        public static string ServerRuntimeMessageFormatJa = "<style>" +
            ".ig-note {background-color:#FFA54F;display:inline-block;margin-top:40px;padding:10px;border-radius:3px;font-family:\"'Segoe UI\",Arial,sans-serif;}" +
            ".ig-note-bold {font-weight:bold;}</style><div class=\"ig-note\">" +
            "<span class=\"ig-note-bold\">注: </span>";

        public static string ServerRuntimeMessage(string serverRuntime, string culture)
        {
            string template;
            string message;

            if (culture == "JA")
            {
                template = ServerRuntimeMessageFormatJa;

                if (serverRuntime == XmlSchema.Values.ServerRuntime.Remote)
                    message = ServerRuntimeMessageRemoteJa;
                else if (serverRuntime == XmlSchema.Values.ServerRuntime.Hosted)
                    message = ServerRuntimeMessageHostedJa;
                else if (serverRuntime == XmlSchema.Values.ServerRuntime.HostedRemote)
                    message = ServerRuntimeMessageHostedRemoteJa;
                else
                    return null;
            }
            else
            {
                template = ServerRuntimeMessageFormat;

                if (serverRuntime == XmlSchema.Values.ServerRuntime.Remote)
                    message = ServerRuntimeMessageRemote;
                else if (serverRuntime == XmlSchema.Values.ServerRuntime.Hosted)
                    message = ServerRuntimeMessageHosted;
                else if (serverRuntime == XmlSchema.Values.ServerRuntime.HostedRemote)
                    message = ServerRuntimeMessageHostedRemote;
                else
                    return null;
            }

            return template + message + "</div>";
        }
    }
}
