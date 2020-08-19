#region
using System;
using System.Collections;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Linq;
using Infragistics.Web.Mvc.Framework;
using Infragistics.Web.Mvc.Scheduler;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Class describing options available for the Scheduler.
    /// </summary>
    public class SchedulerModel : LocalizationBaseModel
	{
        //#region Members
        private IHtmlHelper _helper;
        //#endregion

        #region Properties: IDictionary
        /// <summary>
        /// Sets custom attributes for the main html element used by the control
        /// </summary>
        /// <remarks>
        /// <p class="body">Dictionary of attributes passed to <c>TagBuilder.MergeAttributes(value)</c>.</p>
        /// </remarks>
        public IDictionary<string, object> HtmlAttributes { get; set; }
        #endregion

        #region Properties: DataSource
        /// <summary>
        /// Gets and sets the data source of the Scheduler.
        /// </summary>
        [HtmlAttributeName("ig-data-source")]
        public object DataSource
        {
            get { return GetValue<object>("dataSource"); }
            set { SetValue<object>("dataSource", value); }
        }

        /// <summary>
        /// Gets and sets the resources of the Scheduler.
        /// </summary>
        public object Resources
        {
            get { return GetValue<object>("resources"); }
            set { SetValue<object>("resources", value); }
        }
        #endregion

        #region Properties: AgendaViewSettings, MonthViewSettings, WeekViewSettings, DayViewSettings, Views

        /// <summary>
        /// Gets and sets the AgendaView settings.
        /// </summary>
        public SchedulerAgendaViewSettings AgendaViewSettings
        {
            get { return GetModel<SchedulerAgendaViewSettings>("agendaViewSettings"); }
            set { SetModel("agendaViewSettings", value); }
        }

        /// <summary>
        /// Gets and sets the MonthView settings.
        /// </summary>
        public SchedulerMonthViewSettings MonthViewSettings
        {
            get { return GetModel<SchedulerMonthViewSettings>("monthViewSettings"); }
            set { SetModel("monthViewSettings", value); }
        }

        /// <summary>
        /// Gets and sets the WeekView settings.
        /// </summary>
        public SchedulerWeekViewSettings WeekViewSettings
        {
            get { return GetModel<SchedulerWeekViewSettings>("weekViewSettings");  }
            set { SetModel("weekViewSettings", value); }
        }

        /// <summary>
        /// Gets or sets the dayView settings.
        /// </summary>
        public SchedulerDayViewSettings DayViewSettings
        {
            get { return GetModel<SchedulerDayViewSettings>("dayViewSettings"); }
            set { SetModel("dayViewSettings", value); }
        }

        /// <summary>
        /// Gets and sets the ViewMode settings.
        /// </summary>
        public List<SchedulerViewMode> Views
        {
            get { return GetIEnumerable<List<SchedulerViewMode>>("views"); }
            set { SetIEnumerable("views", value); }
        }
        #endregion

        #region Properties: string

        /// <summary>
        /// Gets and sets the ID of the element that will contain the Scheduler.
        /// </summary>
        public string ID { get; set; }

        /// <summary>
        /// Gets and sets the width of the scheduler.
        /// </summary>
        /// <remarks>
        /// <p class="body">The numeric and string values (valid html units for size) are supported. It includes %, px, em and other units.</p>
        /// </remarks>
        public string Width
        {
            get { return GetString("width"); }
            set { SetString("width", value); }
        }

        /// <summary>
        /// Gets and sets the height of the scheduler.
        /// </summary>
        /// <remarks>
        /// <p class="body">The numeric and string values (valid html units for size) are supported. It includes %, px, em and other units.</p>
        /// </remarks>
        public string Height
        {
            get { return GetString("height"); }
            set { SetString("height", value); }
        }
        #endregion

        #region Properties: bool

        /// <summary>
        /// Gets and sets whether the appointment dialog and the related day and appointment popups should be shown.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is 'false'</p>
        /// </remarks>
        public bool? AppointmentDialogSuppress
        {
            get { return GetBool("appointmentDialogSuppress"); }
            set { SetBool("appointmentDialogSuppress", value); }
        }

        /// <summary>
        /// Get and sets whether to enable/disable the today button.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value is 'true'</p>
        /// </remarks>
        public bool? EnableTodayButton
        {
            get { return GetBool("enableTodayButton"); }
            set { SetBool("enableTodayButton", value); }
        }
		#endregion

		#region Helper
		internal IHtmlHelper Helper
		{
			get { return this._helper; }
			set { this._helper = value; }
		}
		#endregion
	}
}