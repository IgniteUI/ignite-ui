using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.Mvc;
using System.Globalization;

namespace Infragistics.Web.Mvc.Mobile
{
	internal class ButtonRenderer: MobileRendererBase
	{
		#region Constructor
		public ButtonRenderer(HtmlHelper helper, ButtonModel model) : base (helper, model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			this._button = model;
		}
		#endregion //Constructor

		#region Members
		private ButtonModel _button;
		#endregion

		#region Public Properties
		/// <summary>
		/// Returns the tag name to render for the main element
		/// </summary>
		protected override string TagName
		{
			get
			{
                if (this._button.IsSubmitButton)
                    return "input";
				return "button";
			}
		}
		
		/// <summary>
		/// Resource string for the widget. Used in the loader dependent script generation.
		/// </summary>
		public override string Resource
		{
			get { return string.Empty; }
		}
		
		#endregion //Public Properties

		#region Overrides

		/// <summary>
		/// This handled in order to render the options
		/// </summary>
		protected override void BeforeRenderingElement(TagBuilder tag)
		{
			base.BeforeRenderingElement(tag);
			if (this._button.IsSubmitButton)
				tag.MergeAttribute("type", "submit");
			if (!string.IsNullOrEmpty(this._button.Text))
			{
                if (this._button.IsSubmitButton)
                {
                    tag.MergeAttribute("value", this._button.Text);
                }
                else
                {                  
                    tag.AddCssClass("ui-btn");                    
                    tag.InnerHtml = this._button.Text;
                    var attributes = _button.ToHtmlAttributes();              
                    //for new versions add classes
                    foreach (var attr in attributes)
                    {
                        if (attr.Key.Contains("data-"))
                        {
                            switch (attr.Key)
                            {
                                case "data-theme":
                                    tag.AddCssClass("ui-btn-" + attr.Value);
                                    break;
                                case "data-icon":
                                    tag.AddCssClass("ui-icon-" + attr.Value);
                                    if (!attributes.ContainsKey("data-iconpos"))
                                    {
                                        tag.AddCssClass("ui-btn-icon-left");
                                    }
                                    break;
                                case "data-corners":
                                    if (attr.Value.ToString() == "true")
                                    {
                                        tag.AddCssClass("ui-corner-all");
                                    }
                                    break;
                                case "data-iconpos":
                                    tag.AddCssClass("ui-btn-icon-" + attr.Value);      
                                    break;

                                case "data-inline":
                                    tag.AddCssClass("ui-btn-inline");
                                    break;
                                default:
                                    if (attr.Value.ToString() == "true")
                                    {                                     
                                        tag.AddCssClass("ui-" + attr.Key.Split('-')[1]);
                                    }
                                    break;
                            }
                        }

                    }


                }
			}     

		}
		
		/// <summary>
		/// Returns the role name for the widget
		/// </summary>
		protected override string RoleName
		{
			get
			{
				if (this._button.IsSubmitButton)
					return string.Empty;
				return "button";
			}
		}
		#endregion

	}
}