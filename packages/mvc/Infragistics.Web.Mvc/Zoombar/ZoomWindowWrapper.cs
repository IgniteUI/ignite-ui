#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc
{
	#region ZoomWindowWrapper
	/// <summary>
	/// Wrapper around the zoom window object
	/// </summary>
	public class ZoomWindowWrapper
	{
		#region Members
		private ZoomWindow window = new ZoomWindow();
		#endregion //Members

		#region Chained Methods
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoomWindow.Left"/>
		/// </summary>
		/// <param name="left"></param>
		/// <returns></returns>
		public ZoomWindowWrapper Left(int left)
		{
			this.window.Left = left;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ZoomWindow.Width"/>
		/// </summary>
		/// <param name="width"></param>
		/// <returns></returns>
		public ZoomWindowWrapper Width(int width)
		{
			this.window.Width = width;
			return this;
		}
		#endregion //Chained Methods

		#region Reference to ZoomWindow
		/// <summary>
		/// <see cref="ResponsiveSetting"/>
		/// </summary>
		public ZoomWindow ZoomWindow
		{
			get
			{
				return this.window;
			}
		}
		#endregion // Reference to ZoomWindow
	}
	#endregion //ZoomWindowWrapper
}