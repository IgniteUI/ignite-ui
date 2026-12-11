using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Text;

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// Contains common rendering functionality for all mobile widgets.
	/// </summary>
	public abstract class FormWidgetRendererBase : MobileRendererBase
	{
		#region Members
		private FormWidgetBase _formModel;
		#endregion

		/// <summary>
		/// Default constructor.
		/// </summary>
		public FormWidgetRendererBase()
			: base()
		{
		}

		/// <summary>
		/// Create a renderer with the given helper and model
		/// </summary>
		/// <param name="helper"></param>
		/// <param name="model"></param>
		public FormWidgetRendererBase(HtmlHelper helper, FormWidgetBase model)
			: base(helper, model)
		{
			_formModel = model;
		}

		#region Public Methods
		/// <summary>
		/// Overrides the render method to put a label before the form element
		/// </summary>
		/// <returns></returns>
		public override string Render()
		{
			string s = base.Render();
			return AddLabel(s);
		}

		#endregion

		#region Protected Methods
		/// <summary>
		/// Takes in the html of the base element, adds the label, and returns that html
		/// </summary>
		/// <param name="baseElement">The html string of the main element of the widget</param>
		/// <returns>The entire html string to render</returns>
		protected virtual string AddLabel(string baseElement)
		{
			TagBuilder label = new TagBuilder("label");
			label.MergeAttribute("for", this._formModel.ID);
			if (this._formModel.HideLabel)
				label.MergeAttribute("class", "ui-hidden-accessible");
			if (!string.IsNullOrEmpty(this._formModel.Label))
				label.InnerHtml = this._formModel.Label;
			baseElement = label.ToString() + baseElement;
			return baseElement;
		}
		#endregion

	}
}