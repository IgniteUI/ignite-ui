using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.Mvc;
using System.Globalization;
using System.Text.RegularExpressions;

namespace Infragistics.Web.Mvc.Mobile
{
	internal abstract class BaseSliderRenderer : FormWidgetRendererBase
	{
		#region Constructor
		public BaseSliderRenderer(HtmlHelper helper, BaseSliderModel model)
			: base(helper, model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			this._slider = model;
		}
		#endregion //Constructor

		#region Members
		private BaseSliderModel _slider;
		#endregion

		#region Overrides
		/// <summary>
		/// Takes in the html of the base element, adds the label, and returns that html
		/// </summary>
		/// <param name="baseElement">The html string of the main element of the widget</param>
		/// <returns>The entire html string to render</returns>
		protected override string AddLabel(string baseElement)
		{
			TagBuilder label = new TagBuilder("label");
			label.MergeAttribute("for", this._slider.ID);
			if (this._slider.HideLabel)
				label.MergeAttribute("class", "ui-hidden-accessible");
			if (!string.IsNullOrEmpty(this._slider.Label))
				label.InnerHtml = this._slider.Label;
			if (_slider.LabelAlignment == Alignment.Right || _slider.LabelAlignment == Alignment.Left)
				label.MergeAttribute("style", "width:inherit;");
			if (_slider.LabelAlignment == Alignment.Top || _slider.LabelAlignment == Alignment.Left)
				baseElement = label.ToString() + baseElement;
			else
				baseElement = baseElement + label.ToString();
			if (_slider.LabelAlignment == Alignment.Right || _slider.LabelAlignment == Alignment.Left)
				baseElement = "<div data-" + MobileModelBase.JQueryMobileNamespace + "role='fieldcontain'>" + baseElement + "</div>";
			return baseElement;
		}
		#endregion

	}
}