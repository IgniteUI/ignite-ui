#region using
using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
#endregion

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// Wrapper for <see cref="Infragistics.Web.Mvc.Mobile.SliderModel"/> model.
	/// </summary>
	public class SliderWrapper
	{
		#region Members
		private HtmlHelper _helper;
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public SliderModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="helper"></param>
		public SliderWrapper(HtmlHelper helper)
		{
			this._helper = helper;
			this.Model = new SliderModel();
		}
		#endregion //Constructor

		#region Setters (Chaining)

		/// <summary>
		/// Gets/sets the ID of the Slider model
		/// </summary>
		/// <param name="id"></param>
		/// <returns></returns>
		public SliderWrapper ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.Theme"/>
		/// </summary>
		/// <param name="theme"></param>
		/// <returns></returns>
		public SliderWrapper Theme(string theme)
		{
			this.Model.Theme = theme;
			return this;
		}

		/// <summary>
		/// <see cref="BaseSliderModel.TrackTheme"/>
		/// </summary>
		/// <param name="trackTheme"></param>
		/// <returns></returns>
		public SliderWrapper TrackTheme(string trackTheme)
		{
			this.Model.TrackTheme = trackTheme;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.Mini"/>
		/// </summary>
		/// <param name="mini"></param>
		/// <returns></returns>
		public SliderWrapper Mini(bool? mini)
		{
			this.Model.Mini = mini;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.UseNative"/>
		/// </summary>
		/// <param name="useNative"></param>
		/// <returns></returns>
		public SliderWrapper UseNative(bool useNative)
		{
			this.Model.UseNative = useNative;
			return this;
		}

		/// <summary>
		/// <see cref="SliderModel.Highlight"/>
		/// </summary>
		/// <param name="highlight"></param>
		/// <returns></returns>
		public SliderWrapper Highlight(bool highlight)
		{
			this.Model.Highlight = highlight;
			return this;
		}

		/// <summary>
		/// <see cref="SliderModel.MinValue"/>
		/// </summary>
		/// <param name="minValue"></param>
		/// <returns></returns>
		public SliderWrapper MinValue(double minValue)
		{
			this.Model.MinValue = minValue;
			return this;
		}

		/// <summary>
		/// <see cref="SliderModel.MaxValue"/>
		/// </summary>
		/// <param name="maxValue"></param>
		/// <returns></returns>
		public SliderWrapper MaxValue(double maxValue)
		{
			this.Model.MaxValue = maxValue;
			return this;
		}

		/// <summary>
		/// <see cref="SliderModel.Value"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public SliderWrapper Value(double value)
		{
			this.Model.Value = value;
			return this;
		}

		/// <summary>
		/// <see cref="SliderModel.Step"/>
		/// </summary>
		/// <param name="step"></param>
		/// <returns></returns>
		public SliderWrapper Step(double step)
		{
			this.Model.Step = step;
			return this;
		}

		/// <summary>
		/// <see cref="FormWidgetBase.Label"/>
		/// </summary>
		/// <param name="label"></param>
		/// <returns></returns>
		public SliderWrapper Label(string label)
		{
			this.Model.Label = label;
			return this;
		}

		/// <summary>
		/// <see cref="FormWidgetBase.HideLabel"/>
		/// </summary>
		/// <param name="hideLabel"></param>
		/// <returns></returns>
		public SliderWrapper HideLabel(bool hideLabel)
		{
			this.Model.HideLabel = hideLabel;
			return this;
		}

		/// <summary>
		/// <see cref="SliderModel.NumericInputDisplayMode"/>
		/// </summary>
		/// <param name="numericInputDisplayMode"></param>
		/// <returns></returns>
		public SliderWrapper NumericInputDisplayMode(DisplayMode numericInputDisplayMode)
		{
			this.Model.NumericInputDisplayMode = numericInputDisplayMode;
			return this;
		}

		/// <summary>
		/// <see cref="BaseSliderModel.LabelAlignment"/>
		/// </summary>
		/// <param name="labelAlignment"></param>
		/// <returns></returns>
		public SliderWrapper LabelAlignment(Alignment labelAlignment)
		{
			this.Model.LabelAlignment = labelAlignment;
			return this;
		}

		/// <summary>
		/// <see cref="BaseSliderModel.Disabled"/>
		/// </summary>
		/// <param name="disabled"></param>
		/// <returns></returns>
		public SliderWrapper Disabled(bool disabled)
		{
			this.Model.Disabled = disabled;
			return this;
		}

		/// <summary>
		/// <see cref="MobileWidgetBase.HtmlAttributes"/>
		/// </summary>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public SliderWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
		{
			this.Model.HtmlAttributes = htmlAttributes;
			return this;
		}

		#endregion //Setters (Chaining)

		#region Public Methods
		/// <summary>
		/// Render the Slider widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <returns></returns>
		public MvcHtmlString Render()
		{
			return MvcHtmlString.Create(new SliderRenderer(this._helper, this.Model).Render());
		}
		#endregion // Public Methods
	}
}