#region using
using System;
using System.Text;
using System.Collections;
using System.Collections.Generic;
using Microsoft.AspNetCore.Mvc.Rendering;
using Infragistics.Web.Mvc.Scheduler;
using Microsoft.AspNetCore.Html;
#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="SchedulerModel"/> model.
    /// </summary>
    public class SchedulerWrapper
    {
        #region Members
        private IHtmlHelper _helper;
        #endregion

        #region Properties
        /// <summary>
        /// A reference to <see cref="SchedulerModel"/>.
        /// </summary>
        public SchedulerModel Model { get; set; }
        #endregion

        #region Constructor
        /// <summary>
        /// Default constructor
        /// </summary>
        /// <param name="helper"></param>
        public SchedulerWrapper(IHtmlHelper helper)
        {
            this._helper = helper;
            this.Model = new SchedulerModel();
			this.Model.Helper = helper;
		}
        #endregion

        #region Setters
        /// <summary>
        /// <see cref="SchedulerModel.DataSource"/>
        /// </summary>
        /// <param name="dataSource"></param>
        /// <returns></returns>
        public SchedulerWrapper DataSource(object dataSource)
        {
            this.Model.DataSource = dataSource;
            return this;
        }

        /// <summary>
        /// <see cref="SchedulerModel.Resources"/>
        /// </summary>
        /// <param name="resources"></param>
        /// <returns></returns>
        public SchedulerWrapper Resources(object resources)
        {
            this.Model.Resources = resources;
            return this;
        }

        /// <summary>
        /// <see cref="SchedulerModel.HtmlAttributes"/>
        /// </summary>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public SchedulerWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
        {
            this.Model.HtmlAttributes = htmlAttributes;
            return this;
        }

        #endregion

        #region Setters: ClientEvents
#if MOBILE
		/// <summary>
		/// <see cref="MobileModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="events"></param>
		/// <returns></returns>
#else
        /// <summary>
        /// <see cref="ModelWidgetBase.ClientEvents"/>
        /// </summary>
        /// <param name="events"></param>
        /// <returns></returns>
#endif
        public SchedulerWrapper ClientEvents(Dictionary<string, string> events)
        {
            this.Model.ClientEvents = events;
            return this;
        }

#if MOBILE
		/// <summary>
		/// <see cref="MobileModelWidgetBase.AddClientEvent"/>
		/// </summary>
		/// <param name="eventName"></param>
		/// <param name="jsFunction"></param>
		/// <returns></returns>
#else
        /// <summary>
        /// <see cref="ModelWidgetBase.AddClientEvent"/>
        /// </summary>
        /// <param name="eventName"></param>
        /// <param name="jsFunction"></param>
        /// <returns></returns>
#endif
        public SchedulerWrapper AddClientEvent(string eventName, string jsFunction)
        {
            this.Model.AddClientEvent(eventName, jsFunction);
            return this;
        }
        #endregion

        /// <summary>
        /// <see cref="SchedulerModel.ID"/>
        /// </summary>
        /// <param name="id"></param>
        /// <returns></returns>
        public SchedulerWrapper ID(string id)
        {
            this.Model.ID = id;
            return this;
        }

        /// <summary>
        /// <see cref="SchedulerModel.Width"/>
        /// </summary>
        /// <param name="width"></param>
        /// <returns></returns>
        public SchedulerWrapper Width(string width)
        {
            this.Model.Width = width;
            return this;
        }

        /// <summary>
        /// <see cref="SchedulerModel.Height"/>
        /// </summary>
        /// <param name="height"></param>
        /// <returns></returns>
        public SchedulerWrapper Height(string height)
        {
            this.Model.Height = height;
            return this;
        }

        /// <summary>
        /// <see cref="SchedulerModel.AgendaViewSettings"/>
        /// </summary>
        /// <param name="AgendaViewActionWrapper"></param>
        /// <returns></returns>
        public SchedulerWrapper AgendaViewSettings(Action<SchedulerAgendaViewSettingsWrapper> AgendaViewActionWrapper)
        {
            SchedulerAgendaViewSettingsWrapper agendaViewSettingsWrapper = new SchedulerAgendaViewSettingsWrapper(this.Model.AgendaViewSettings);
            AgendaViewActionWrapper(agendaViewSettingsWrapper);
            return this;
        }

        /// <summary>
        /// <see cref="SchedulerModel.MonthViewSettings"/>
        /// </summary>
        /// <param name="monthViewActionWrapper"></param>
        /// <returns></returns>
        public SchedulerWrapper MonthViewSettings(Action<SchedulerMonthViewSettingsWrapper> monthViewActionWrapper)
        {
            SchedulerMonthViewSettingsWrapper monthVewSettingsWrapper = new SchedulerMonthViewSettingsWrapper(this.Model.MonthViewSettings);
            monthViewActionWrapper(monthVewSettingsWrapper);
            return this;
        }

        /// <summary>
        /// <see cref="SchedulerModel.WeekViewSettings"/>
        /// </summary>
        /// <param name="weekViewActionWrapper"></param>
        /// <returns></returns>
        public SchedulerWrapper WeekViewSettings(Action<SchedulerWeekViewSettingsWrapper> weekViewActionWrapper)
        {
            SchedulerWeekViewSettingsWrapper weekViewSettingsWrapper = new SchedulerWeekViewSettingsWrapper(this.Model.WeekViewSettings);
            weekViewActionWrapper(weekViewSettingsWrapper);
            return this;
        }

        /// <summary>
        /// Days the view settings.
        /// </summary>
        /// <param name="dayViewActionWrapper">The day view action wrapper.</param>
        /// <returns></returns>
        public SchedulerWrapper DayViewSettings(Action<SchedulerDayViewSettingsWrapper> dayViewActionWrapper)
        {
            SchedulerDayViewSettingsWrapper dayViewSettingsWrapper = new SchedulerDayViewSettingsWrapper(this.Model.DayViewSettings);
            dayViewActionWrapper(dayViewSettingsWrapper);
            return this;
        }

        /// <summary>
        /// <see cref="SchedulerModel.Views"/>
        /// </summary>
        /// <param name="viewModeActionWrapper"></param>
        /// <returns></returns>
        public SchedulerWrapper Views(Action<SchedulerViewModeSettingsWrapper> viewModeActionWrapper)
        {
            SchedulerViewModeSettingsWrapper viewModeWrapper = new SchedulerViewModeSettingsWrapper(this.Model.Views);
            viewModeActionWrapper(viewModeWrapper);
            return this;
        }

        /// <summary>
        /// <see cref="SchedulerModel.AppointmentDialogSuppress"/>
        /// </summary>
        /// <param name="enable"></param>
        /// <returns></returns>
        public SchedulerWrapper AppointmentDialogSupress(bool? enable)
        {
            this.Model.AppointmentDialogSuppress = enable;
            return this;
        }

        /// <summary>
        /// <see cref="SchedulerModel.EnableTodayButton"/>
        /// </summary>
        /// <param name="enable"></param>
        /// <returns></returns>
        public SchedulerWrapper EnableTodayButton(bool? enable)
        {
            this.Model.EnableTodayButton = enable;
            return this;
        }

        #region Render
        /// <summary>
        /// Render the Scheduler widget with the accumulated model changes in the wrapper.
        /// </summary>
        /// <returns>A HTML div and a script tag that adds the scheduler widget to the div.</returns>
        public HtmlString Render()
        {
			return (new SchedulerRenderer(this._helper, this.Model).Render());
        }

		#endregion
	}
}