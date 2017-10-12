using Microsoft.AspNetCore.Mvc.Rendering;
using System;
using System.Collections.Generic;
using System.Linq;


namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Class used to render notifier control
    /// </summary>
    public class NotifierRenderer : PopoverRenderer
    {
        #region Constructors
		/// <summary>
        /// Initializes a new instance of the <see cref="NotifierRenderer"/> class.
        /// </summary>
        /// <param name="helper">The html helper.</param>
        /// <param name="model">The popover model.</param>
        public NotifierRenderer(IHtmlHelper helper, NotifierModel model) : base(helper, model)  {}
		#endregion //Constructors

        #region Public Properties
        /// <summary>
        /// Resource string for the widget. Used in the loader dependent script generation.
        /// </summary>
        public override string Resource
        {
            get { return "igNotifier"; }
        }
        #endregion //Public Properties
    }
}