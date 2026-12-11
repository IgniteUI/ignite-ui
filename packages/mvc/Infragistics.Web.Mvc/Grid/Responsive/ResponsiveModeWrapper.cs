#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc
{
	#region ResponsiveModeWrapper
	/// <summary>
	/// Wrapper around the responsive mode object
	/// </summary>
	public class ResponsiveModeWrapper
	{
		#region Members
		private ResponsiveMode r = new ResponsiveMode();
		#endregion //Members

		#region Chained Methods
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ResponsiveMode.MinWidth"/>
		/// </summary>
		/// <param name="width"></param>
		/// <returns></returns>
		public ResponsiveModeWrapper MinWidth(int? width)
		{
			r.MinWidth = width;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ResponsiveMode.MaxWidth"/>
		/// </summary>
		/// <param name="width"></param>
		/// <returns></returns>
		public ResponsiveModeWrapper MaxWidth(int? width)
		{
			r.MaxWidth = width;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ResponsiveMode.MinHeight"/>
		/// </summary>
		/// <param name="height"></param>
		/// <returns></returns>
		public ResponsiveModeWrapper MinHeight(int? height)
		{
			r.MinHeight = height;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ResponsiveMode.MaxHeight"/>
		/// </summary>
		/// <param name="height"></param>
		/// <returns></returns>
		public ResponsiveModeWrapper MaxHeight(int? height)
		{
			r.MaxHeight = height;
			return this;
		}
		#endregion //Chained Methods

		#region Reference to ResponsiveMode
		/// <summary>
		/// <see cref="ResponsiveMode"/>
		/// </summary>
		public ResponsiveMode ResponsiveMode
		{
			get
			{
				return this.r;
			}
		}
		#endregion Reference to ResponsiveMode
	}
	#endregion //ResponsiveModeWrapper
}