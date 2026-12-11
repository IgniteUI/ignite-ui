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
	/// Wrapper around the column widths object
	/// </summary>
	public class ColumnWidthsWrapper
	{
		#region Members
		private ColumnWidths c = new ColumnWidths();
		#endregion //Members

		#region Chained Methods
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ColumnWidths.StringType"/>
		/// </summary>
		/// <param name="width"></param>
		/// <returns></returns>
		public ColumnWidthsWrapper StringType(int? width)
		{
			c.StringType = width;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ColumnWidths.NumberType"/>
		/// </summary>
		/// <param name="width"></param>
		/// <returns></returns>
		public ColumnWidthsWrapper NumberType(int? width)
		{
			c.NumberType = width;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ColumnWidths.BoolType"/>
		/// </summary>
		/// <param name="width"></param>
		/// <returns></returns>
		public ColumnWidthsWrapper BoolType(int? width)
		{
			c.BoolType = width;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ColumnWidths.DateType"/>
		/// </summary>
		/// <param name="width"></param>
		/// <returns></returns>
		public ColumnWidthsWrapper DateType(int? width)
		{
			c.DateType = width;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ColumnWidths.ObjectType"/>
		/// </summary>
		/// <param name="width"></param>
		/// <returns></returns>
		public ColumnWidthsWrapper ObjectType(int? width)
		{
			c.ObjectType = width;
			return this;
		}
		#endregion //Chained Methods

		#region Reference to ResponsiveMode
		/// <summary>
		/// <see cref="ResponsiveMode"/>
		/// </summary>
		public ColumnWidths ColumnWidths
		{
			get
			{
				return this.c;
			}
		}
		#endregion Reference to ResponsiveMode
	}
	#endregion //ResponsiveModeWrapper
}