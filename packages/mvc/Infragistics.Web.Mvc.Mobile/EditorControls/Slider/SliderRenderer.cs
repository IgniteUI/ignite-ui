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
	internal class SliderRenderer : BaseSliderRenderer
	{
		#region Constructor
		public SliderRenderer(HtmlHelper helper, SliderModel model) : base (helper, model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			this._slider = model;
		}
		#endregion //Constructor

		#region Members
		private SliderModel _slider;
		private bool _renderStyle = true;
		#endregion

		#region Public Properties
		/// <summary>
		/// Returns the tag name to render for the main element
		/// </summary>
		protected override string TagName
		{
			get
			{
				return "input";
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
		/// Renders the html for this model
		/// </summary>
		/// <returns></returns>
		public override string Render()
		{
			if (this._slider.HtmlAttributes != null)
			{
				Regex display = new Regex("display[\\s]*:[\\s]*[a-z]*", RegexOptions.IgnoreCase);
				foreach (KeyValuePair<string, object> kvp in this._slider.HtmlAttributes)
				{
					if (kvp.Key.ToLower() == "style")
					{
						if (kvp.Value != null && kvp.Value is string && display.IsMatch(kvp.Value as string))
						{
							this._slider.HtmlAttributes[kvp.Key] = display.Replace(kvp.Value as string, "display:" + GetDisplayString(this._slider.NumericInputDisplayMode));
							_renderStyle = false;
							break;
						}
					}
				}
			}
			return base.Render();
		}

		private string GetDisplayString(DisplayMode display)
		{
			if (display == DisplayMode.Inline)
				return "inline-block";
			if (display == DisplayMode.Block)
				return "block";
			return "none";
		}

		/// <summary>
		/// This handled in order to render the options
		/// </summary>
		protected override void BeforeRenderingElement(TagBuilder tag)
		{
			base.BeforeRenderingElement(tag);
			// render name, which is used to persist client value between postbacks
			string id = this._slider.InputName;
			if (!string.IsNullOrEmpty(id))
				tag.MergeAttribute("name", id);
			//
			tag.MergeAttribute("type", "range");
			if (_slider.Value != null)
				tag.MergeAttribute("value", _slider.Value.ToString());
			if (_slider.MaxValue != null)
				tag.MergeAttribute("max", _slider.MaxValue.ToString());
			if (_slider.MinValue != null)
				tag.MergeAttribute("min", _slider.MinValue.ToString());
			if (_slider.Step != null)
				tag.MergeAttribute("step", _slider.Step.ToString());
			if (_renderStyle)
				tag.MergeAttribute("style", "display:" + GetDisplayString(this._slider.NumericInputDisplayMode));
		}
		
		/// <summary>
		/// Returns the role name for the widget
		/// </summary>
		protected override string RoleName
		{
			get
			{
				return string.Empty;
			}
		}
		#endregion

	}
}