using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Web;
using System.Web.Mvc;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Class used to render popover control
    /// </summary>
    public class PopoverRenderer : RendererBase
	{
        #region Members
		private HtmlHelper helper;
		private PopoverModel model;
		#endregion //Members

		#region Constructors
		/// <summary>
        /// Initializes a new instance of the <see cref="PopoverRenderer"/> class.
        /// </summary>
        /// <param name="helper">The html helper.</param>
        /// <param name="popoverModel">The popover model.</param>
        public PopoverRenderer(HtmlHelper helper, PopoverModel popoverModel)
        {
            if (popoverModel == null)
				throw new ArgumentNullException("popoverModel");

            this.helper = helper;
			this.model = popoverModel;
        }
		#endregion //Constructors

        #region Public Methods
		/// <summary>
		/// Renders this popover model instance.
		/// </summary>
		/// <returns>igPopover string</returns>
		public string Render()
		{
            if (string.IsNullOrEmpty(this.model.ID))
            {
                this.model.ID = this.helper.GenerateSequentialID(this.model.WidgetIdBase);
            }
            StringBuilder builder = new StringBuilder();
            builder.Append("<script type=\"text/javascript\">");
            builder.Append(this.StartString());
            builder.Append("$('#");
            builder.Append(this.model.ID);
            builder.Append("')." + this.model.WidgetName + "(");
            builder.Append(this.model.ToJson());
            builder.Append(");");
            builder.Append(this.EndString());
            builder.Append("</script>");
#if TRIAL
            builder.Append(ScriptFile.GetWatermarkScript());
#endif
            return builder.ToString();
		}
		#endregion //Public Methods

		#region Public Properties
		/// <summary>
		/// Resource string for the widget. Used in the loader dependent script generation.
		/// </summary>
		public override string Resource
		{
			get { return "igPopover"; }
		}
		#endregion //Public Properties
    }
}