#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc
{
	#region ResponsiveSettingWrapper
	/// <summary>
	/// Wrapper around the responsive setting object
	/// </summary>
	public class ResponsiveSettingWrapper
	{
		#region Members
		private ResponsiveSetting r = new ResponsiveSetting();
		#endregion //Members

		#region Chained Methods
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ResponsiveSetting.AddPredefinedMode"/>
		/// </summary>
		/// <param name="key"></param>
		/// <param name="mode"></param>
		/// <returns></returns>
		public ResponsiveSettingWrapper AddPredefinedMode(string key, string mode)
		{
			r.AddPredefinedMode(key, mode);
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ResponsiveSetting.AddExplicitMode"/>
		/// </summary>
		/// <param name="key"></param>
		/// <param name="mode"></param>
		/// <returns></returns>
		public ResponsiveSettingWrapper AddExplicitMode(string key, Action<ResponsiveModeWrapper> mode)
		{
			var w = new ResponsiveModeWrapper();
			mode(w);
			r.AddExplicitMode(key, w.ResponsiveMode);
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ResponsiveSetting.AddSingleColumnTemplate"/>
		/// </summary>
		/// <param name="key"></param>
		/// <param name="template"></param>
		/// <returns></returns>
		public ResponsiveSettingWrapper AddSingleColumnTemplate(string key, string template)
		{
			r.AddSingleColumnTemplate(key, template);
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ResponsiveSetting.AddColumnModeConfiguration"/>
		/// </summary>
		/// <param name="key"></param>
		/// <param name="conf"></param>
		/// <returns></returns>
		public ResponsiveSettingWrapper AddColumnModeConfiguration(string key, Action<ResponsiveColumnConfigurationWrapper> conf)
		{
			var w = new ResponsiveColumnConfigurationWrapper();
			conf(w);
			r.AddColumnModeConfiguration(key, w.ResponsiveColumnConfiguration);
			return this;
		}
		#endregion //Chained Methods

		#region Reference to ResponsiveSetting
		/// <summary>
		/// <see cref="ResponsiveSetting"/>
		/// </summary>
		public ResponsiveSetting ResponsiveSetting
		{
			get
			{
				return this.r;
			}
		}
		#endregion // Reference to ResponsiveSetting
	}
	#endregion //ResponsiveSettingWrapper
}