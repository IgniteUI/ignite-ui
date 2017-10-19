using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace Infragistics.Web.Mvc
{
    #region example to use
    // To use that file, it should be included into a MVC project
    // View should contain links to js and css files. Example:
    /*
    <%@ Import Namespace="Infragistics.Web.Mvc" %>

    <head runat="server">
         <title></title>
         <link href="../../Content/Site.css" rel="stylesheet" type="text/css" />
         <link href="../../Content/ui.theme.css" rel="stylesheet" type="text/css" />
         <link href="../../Content/ig.ui.combo.css" rel="stylesheet" type="text/css" />
         <script src="../../Scripts/jquery-1.4.1.js" type="text/javascript"></script>
         <script src="../../Scripts/jquery.ui.core.js" type="text/javascript"></script>
         <script src="../../Scripts/jquery.ui.widget.js" type="text/javascript"></script>
         <script src="../../Scripts/ig.ui.combo.js" type="text/javascript"></script>
    </head>

    <body>
         <div class="page">
            <% Html.Infragistics.Schduler().ID("igScheduler1").Render() %>
         </div>
    </body>
    */
    #endregion

    /// <summary>
    /// Container of Scheduler.
    /// </summary>
    public partial class InfragisticsSuite<TModel>
    {
        #region SchedulerExtention
        //private MvcHtmlString SetupScheduler(SchedulerModel schedulerModel)
        //{
        //    schedulerModel.Helper = this.Helper;
        //    schedulerModel.data
        //}

        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public SchedulerWrapper Scheduler()
        {
            return new SchedulerWrapper(this.Helper);
        }
        #endregion
    }
}