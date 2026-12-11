#region usings
using Infragistics.Web.Mvc.Framework;
using System;
using System.Collections.Generic;
#endregion //usings

namespace Infragistics.Web.Mvc
{
	#region GridResponsiveWrapper
	/// <summary>
	/// Wrapper around the grid responsive object
	/// </summary>
    public class GridResponsiveWrapper : LocalizationFeatureWrapper<GridResponsive, GridResponsiveWrapper>
	{
		#region Chained Methods
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.GridResponsive.ColumnSettings"/>
		/// </summary>
		/// <param name="builder"></param>
		/// <returns></returns>
		public GridResponsiveWrapper ColumnSettings(Action<ResponsiveColumnSettingBuilder<ResponsiveColumnSetting>> builder)
		{
			var b = new ResponsiveColumnSettingBuilder<ResponsiveColumnSetting>();
			builder(b);
			this.f.ColumnSettings = b.Settings;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.GridResponsive.ReactOnContainerWidthChanges"/>
		/// </summary>
		/// <param name="react"></param>
		/// <returns></returns>
		public GridResponsiveWrapper ReactOnContainerWidthChanges(bool? react)
		{
            this.f.ReactOnContainerWidthChanges = react;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.GridResponsive.ForceResponsiveGridWidth"/>
		/// </summary>
		/// <param name="responsiveGridWidth"></param>
		/// <returns></returns>
		public GridResponsiveWrapper ForceResponsiveGridWidth(bool? responsiveGridWidth)
		{
            this.f.ForceResponsiveGridWidth = responsiveGridWidth;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.GridResponsive.ResponsiveSensitivity"/>
		/// </summary>
		/// <param name="sensitivity"></param>
		/// <returns></returns>
		public GridResponsiveWrapper ResponsiveSensitivity(int? sensitivity)
		{
            this.f.ResponsiveSensitivity = sensitivity;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.GridResponsive.ResponsiveModes"/>
		/// </summary>
		/// <param name="config"></param>
		/// <returns></returns>
		public GridResponsiveWrapper ResponsiveModes(Action<ResponsiveSettingWrapper> config)
		{
			var b = new ResponsiveSettingWrapper();
			config(b);
			this.f.ResponsiveModes = b.ResponsiveSetting;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.GridResponsive.EnableVerticalRendering"/>
		/// </summary>
		/// <param name="enable"></param>
		/// <returns></returns>
		public GridResponsiveWrapper EnableVerticalRendering(bool? enable)
		{
            this.f.EnableVerticalRendering = enable;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.GridResponsive.SingleColumnTemplate"/>
		/// </summary>
		public GridResponsiveWrapper SingleColumnTemplate(Action<ResponsiveSettingWrapper> template)
		{
			var t = new ResponsiveSettingWrapper();
			template(t);
			this.f.SingleColumnTemplate = t.ResponsiveSetting;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.GridResponsive.WindowWidthToRenderVertically"/>
		/// </summary>
		/// <param name="width"></param>
		/// <returns></returns>
		public GridResponsiveWrapper WindowWidthToRenderVertically(string width)
		{
            this.f.WindowWidthToRenderVertically = width;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.GridResponsive.PropertiesColumnWidth"/>
		/// </summary>
		/// <param name="width"></param>
		/// <returns></returns>
		public GridResponsiveWrapper PropertiesColumnWidth(string width)
		{
            this.f.PropertiesColumnWidth = width;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.GridResponsive.ValuesColumnWidth"/>
		/// </summary>
		/// <param name="width"></param>
		/// <returns></returns>
		public GridResponsiveWrapper ValuesColumnWidth(string width)
		{
            this.f.ValuesColumnWidth = width;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.GridResponsive.AllowedColumnWidthPerType"/>
		/// </summary>
		/// <param name="config"></param>
		/// <returns></returns>
		public GridResponsiveWrapper AllowedColumnWidthPerType(Action<ColumnWidthsWrapper> config)
		{
			var b = new ColumnWidthsWrapper();
			config(b);
            this.f.AllowedColumnWidthPerType = b.ColumnWidths;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="clientEvents"></param>
		/// <returns></returns>
		public GridResponsiveWrapper ClientEvents(Dictionary<string, string> clientEvents)
		{
            this.f.ClientEvents = clientEvents;
			return this;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.AddClientEvent"/>
		/// </summary>
		/// <param name="eventName"></param>
		/// <param name="eventHandler"></param>
		/// <returns></returns>
		public GridResponsiveWrapper AddClientEvent(string eventName, string eventHandler)
		{
            this.f.AddClientEvent(eventName, eventHandler);
			return this;
		}
		#endregion //Chained Methods

		#region Reference to GridResponsive
		/// <summary>
		/// <see cref="GridResponsive"/>
		/// </summary>
		public GridResponsive GridResponsive
		{
			get
			{
				return this.f;
			}
		}
		#endregion Reference to GridResponsive

		/// <summary>
		/// 
		/// </summary>
		/// <param name="inherit"></param>
		/// <returns></returns>
		public GridResponsiveWrapper Inherit(bool? inherit)
		{
            this.f.Inherit = inherit;
			return this;
		}
	}
	#endregion //GridResponsiveWrapper
}