using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	public partial class RadialMenuNumericItem<T>
		: RadialMenuItem<T, RadialMenuNumericItemModel, RadialMenuNumericItem<T>>
		where T : class
	{
		///<summary>
		///Sets the value for the numeric item.
		///</summary>
		///<value>The value for the item.</value>
		public RadialMenuNumericItem<T> Value(Double value)
		{
			this.Model.Value = value;
			return (RadialMenuNumericItem<T>)this;
		}
	}
}