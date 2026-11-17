#region using
using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
#endregion

namespace Infragistics.Web.Mvc
{
	#region ScriptFile
	/// <summary>
	/// Class used to register required js scripts only once per page.
	/// </summary>
	internal static class ScriptFile
	{
#if TRIAL
        #region Watermark Script Block
        public static string GetWatermarkScript()
        {
            StringBuilder str = new StringBuilder();

            str.Append("<script type='text/javascript'>");

            str.Append("(function ($) {$(document).ready(function () {var wm = $(\"#__ig_wm__\").length > 0 ? $(\"#__ig_wm__\") : $('<div id=\"__ig_wm__\"></div>').appendTo(document.body);wm.css({position: 'fixed',bottom: 0,right: 0,zIndex: 1000}).addClass('ui-igtrialwatermark');});}(jQuery));");

            str.Append("</script>");
            str.Append("\r\n");

            return str.ToString();
        }
		#endregion
#endif
	}
	#endregion
}