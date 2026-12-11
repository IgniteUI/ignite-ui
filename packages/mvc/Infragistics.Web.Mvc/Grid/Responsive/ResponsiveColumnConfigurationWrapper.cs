#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc
{
	#region ResponsiveColumnConfigurationWrapper
	/// <summary>
	/// Wrapper around the responsive column configuration object
	/// </summary>
	public class ResponsiveColumnConfigurationWrapper
	{
		#region Members
		private ResponsiveColumnConfiguration r = new ResponsiveColumnConfiguration();
		#endregion //Members

		#region Chained Methods
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ResponsiveColumnConfiguration.Hidden"/>
		/// </summary>
		/// <param name="hidden"></param>
		/// <returns></returns>
		public ResponsiveColumnConfigurationWrapper Hidden(bool? hidden)
		{
			r.Hidden = hidden;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ResponsiveColumnConfiguration.Template"/>
		/// </summary>
		/// <param name="template"></param>
		/// <returns></returns>
		public ResponsiveColumnConfigurationWrapper Template(string template)
		{
			r.Template = template;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ResponsiveColumnConfiguration.Formatter"/>
		/// </summary>
		/// <param name="formatter"></param>
		/// <returns></returns>
		public ResponsiveColumnConfigurationWrapper Formatter(string formatter)
		{
			r.Formatter = formatter;
			return this;
		}
		#endregion //Chained Methods

		#region Reference to ResponsiveMode
		/// <summary>
		/// <see cref="ResponsiveColumnConfiguration"/>
		/// </summary>
		public ResponsiveColumnConfiguration ResponsiveColumnConfiguration
		{
			get
			{
				return this.r;
			}
		}
		#endregion Reference to ResponsiveMode
	}
	#endregion //ResponsiveColumnConfigurationWrapper
}