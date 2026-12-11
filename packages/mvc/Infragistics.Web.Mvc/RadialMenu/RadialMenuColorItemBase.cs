using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	public abstract partial class RadialMenuColorItemBase<T, M, A>
		: RadialMenuItem<T, M, A>
		where T : class
		where M : RadialMenuColorItemBaseModel, new()
		where A : RadialMenuColorItemBase<T, M, A>
	{
		/// <summary>
		/// Sets the color for the item.
		/// </summary>
		/// <param name="color">The color value for the item</param>
		public A Color(string color)
		{
			this.Model.Color = color;
			return (A)this;
		}
	}
}