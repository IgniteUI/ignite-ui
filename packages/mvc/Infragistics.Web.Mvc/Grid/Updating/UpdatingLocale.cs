using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Grid.Updating
{
    /// <summary>
    /// Class defining Updating locale related options
    /// </summary>
    public class UpdatingLocale : ModelBase
    {
        /// <summary>
        ///Done label
        /// </summary>
        public string DoneLabel
        {
            get { return GetString("doneLabel"); }
            set { SetString("doneLabel", value); }
        }
        /// <summary>
        ///Done tooltip
        /// </summary>
        public string DoneTooltip
        {
            get { return GetString("doneTooltip"); }
            set { SetString("doneTooltip", value); }
        }
        /// <summary>
        ///Cancel label
        /// </summary>
        public string CancelLabel
        {
            get { return GetString("cancelLabel"); }
            set { SetString("cancelLabel", value); }
        }
        /// <summary>
        ///Cancel tooltip
        /// </summary>
        public string CancelTooltip
        {
            get { return GetString("cancelTooltip"); }
            set { SetString("cancelTooltip", value); }
        }
        /// <summary>
        ///Add row label
        /// </summary>
        public string AddRowLabel
        {
            get { return GetString("addRowLabel"); }
            set { SetString("addRowLabel", value); }
        }
        /// <summary>
        ///Add row tooltip
        /// </summary>
        public string AddRowTooltip
        {
            get { return GetString("addRowTooltip"); }
            set { SetString("addRowTooltip", value); }
        }
        /// <summary>
        ///Delete row label
        /// </summary>
        public string DeleteRowLabel
        {
            get { return GetString("deleteRowLabel"); }
            set { SetString("deleteRowLabel", value); }
        }
        /// <summary>
        ///Delete row tooltip
        /// </summary>
        public string DeleteRowTooltip
        {
            get { return GetString("deleteRowTooltip"); }
            set { SetString("deleteRowTooltip", value); }
        }
    }
}