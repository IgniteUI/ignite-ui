#region using
using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
using System.Collections.Specialized;
#endregion

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// Class describing options available for the Mobile Slider.
	/// </summary>
	public class SliderModel : BaseSliderModel
	{
		#region private members
		private double? _value;
		private double? _min;
		private double? _max;
		private double? _step;
		private DisplayMode _numericDisplayMode;

		private const int SLIDER_DEFAULT_MINIMUM = 0;
		private const int SLIDER_DEFAULT_MAXIMUM = 100;
		#endregion
		
		#region Constructor
		/// <summary>
		/// Create SliderModel
		/// </summary>
		public SliderModel()
		{
			this.MinValue = SLIDER_DEFAULT_MINIMUM;
			this.MaxValue = SLIDER_DEFAULT_MAXIMUM;
		}
		#endregion // Constructor

		#region Public Properties

		/// <summary>
		/// Gets/sets whether to render an active state to fill on track
		/// </summary>
		public bool? Highlight
		{
			get { return GetBool("highlight"); }
			set { SetBool("highlight", value); }
		}

		/// <summary>
		/// Gets/sets the starting value of the slider
		/// </summary>
		public double? Value
		{
			get { return _value; }
			set { _value = value; }
		}

		/// <summary>
		/// Gets/sets the minimum value of the slider
		/// </summary>
		public double? MinValue
		{
			get { return _min; }
			set { _min = value; }
		}

		/// <summary>
		/// Gets/sets the maximum value of the slider
		/// </summary>
		public double? MaxValue
		{
			get { return _max; }
			set { _max = value; }
		}

		/// <summary>
		/// Gets/sets the step attribute of the slider (how much to increment on one click)
		/// </summary>
		public double? Step
		{
			get { return _step; }
			set { _step = value; }
		}

		/// <summary>
		/// Gets/sets the display attribute to set on the input of type='number' next to the slider.
		/// </summary>
		public DisplayMode NumericInputDisplayMode
		{
			get { return _numericDisplayMode; }
			set { _numericDisplayMode = value; }
		}
		
		#endregion // Public Properties

		#region Overrides
		private string _selector;
		/// <summary>
		/// Returns the selector to find Slider widgets via JavaScript
		/// </summary>
		public override string Selector
		{
			get
			{
				if (string.IsNullOrEmpty(_selector))
					_selector = ":jqmData(role='slider')";
				return _selector;
			}
			set
			{
				_selector = value;
			}
		}

		/// <summary>
		/// Returns the name of the id that will be used for this type of model
		/// </summary>
		public override string IdName { get { return "Slider"; } }
		#endregion

	}
}