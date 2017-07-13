using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	public partial class RadialMenuNumericGauge<T>
		: RadialMenuItemBase<T, RadialMenuNumericGaugeModel, RadialMenuNumericGauge<T>>
		where T : class
	{
		///<summary>
		///Sets the pending value for the numeric item.
		///</summary>
		///<value>The pending value for the item.</value>
		public RadialMenuNumericGauge<T> PendingValue(Double value)
		{
			this.Model.PendingValue = value;
			return (RadialMenuNumericGauge<T>)this;
		}

		/// <summary>
		/// Sets the values for tick marks.
		/// </summary>
		/// <param name="ticks">The list of double values representing the tick marks.</param>
		public RadialMenuNumericGauge<T> Ticks(double[] ticks)
		{
			this.Model.Ticks = new List<double>(ticks);
			return (RadialMenuNumericGauge<T>)this;
		}

		/// <summary>
		/// Sets the starting color for the track.
		/// </summary>
		/// <param name="color">The starting color value for the track</param>
		public RadialMenuNumericGauge<T> TrackStartColor(string color)
		{
			this.Model.TrackStartColor = color;
			return (RadialMenuNumericGauge<T>)this;
		}

		/// <summary>
		/// Sets the ending color for the track.
		/// </summary>
		/// <param name="color">The ending color value for the track</param>
		public RadialMenuNumericGauge<T> TrackEndColor(string color)
		{
			this.Model.TrackEndColor = color;
			return (RadialMenuNumericGauge<T>)this;
		}


		///<summary>
		///Sets the value for the numeric item.
		///</summary>
		///<value>The value for the item.</value>
		public RadialMenuNumericGauge<T> Value(Double value)
		{
			this.Model.Value = value;
			return (RadialMenuNumericGauge<T>)this;
		}
	}
}