namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Client events exposed by the Scheduler (igScheduler widget)
    /// </summary>
    public static class SchedulerClientEvents
    {
        /// <summary>
        /// Event which is fired after agenda view range is changed when using previous and next buttons (fired only in Agenda View).
        /// Function takes evt and ui.
        /// Use ui.owner to obtain reference to the scheduler.
        /// Use ui.dateRangeInterval to obtain a reference to the days to be shown in AgendaView mode.
        /// Use ui.newAgendaRangeStartDate to obtain a reference to the newly AgendaView start date.
        /// </summary>
        public const string AgendaRangeChanged = "agendaRangeChanged";

        /// <summary>
        /// Event which is fired before agenda view range is changed when using previous and next buttons (fired only in Agenda View).
        /// Function takes evt and ui.
        /// Use ui.owner to obtain reference to the scheduler.
        /// Use ui.dateRangeInterval to obtain a reference to the days to be shown in AgendaView mode.
        /// Use ui.currentAgendaRangeStartDate to obtain a reference to the current AgendaView start date.
        /// Use ui.newAgendaRangeStartDate to obtain a reference to the newly AgendaView start date.
        /// </summary>
        public const string AgendaRangeChanging = "agendaRangeChanging";

        /// <summary>
        /// Event which is fired after an appointment is created.
        /// Function takes evt and ui.
        /// Use ui.owner to obtain reference to the scheduler.
        /// Use ui.appointment to obtain a reference to the created appointment.
        /// </summary>
        public const string AppointmentCreated = "appointmentCreated";

        /// <summary>
        /// Event which is fired before an appointment is created.
        /// Function takes evt and ui.
        /// Use ui.owner to obtain reference to the scheduler.
        /// Use ui.appointment to obtain a reference to the appointment which is going to be created.
        /// </summary>
        public const string AppointmentCreating = "appointmentCreating";

        /// <summary>
        /// Event which is fired after an appointment is deleted.
        /// Function takes evt and ui.
        /// Use ui.owner to obtain reference to the scheduler.
        /// Use ui.appointmentId to get the id of the deleted appointment.
        /// </summary>
        public const string AppointmentDeleted = "appointmentDeleted";

        /// <summary>
        /// Event which is fired before an appointment is deleted.
        /// Function takes evt and ui.
        /// Use ui.owner to obtain reference to the scheduler.
        /// Use ui.appointment to obtain a reference to the appointment which is going to be deleted.
        /// </summary>
        public const string AppointmentDeleting = "appointmentDeleting";

        /// <summary>
        /// Event which is fired after closing the dialog window for adding/editing an appointment.
        /// Function takes evt and ui.
        /// Use ui.owner to obtain reference to the scheduler.
        /// Use ui.element to obtain reference to the appointment dialog.
        /// Use ui.isAppointmentNew to get whether the appointment is created/updated.
        /// </summary>
        public const string AppointmentDialogClosed = "appointmentDialogClosed";

        /// <summary>
        /// Event which is fired after before clsoing the dialog window for adding/editing an appointment.
        /// Function takes evt and ui.
        /// Use ui.owner to obtain reference to the scheduler.
        /// Use ui.element to obtain reference to the appointment dialog.
        /// Use ui.isAppointmentNew to get whether the appointment is creating/updating.
        /// </summary>
        public const string AppointmentDialogClosing = "appointmentDialogClosing";

        /// <summary>
        /// Event which is fired after opening the dialog for creating/editing appointment.
        /// Function takes evt and ui.
        /// Use ui.owner to obtain reference to the scheduler.
        /// Use ui.element to obtain reference to the appointment dialog.
        /// Use ui.isAppointmentNew to get whether we are creating or updating an appointment.
        /// </summary>
        public const string AppointmentDialogOpened = "appointmentDialogOpened";

        /// <summary>
        /// Event which is fired before opening the dialog for creating/editing appointment.
        /// Function takes evt and ui.
        /// Use ui.owner to obtain reference to the scheduler.
        /// Use ui.element to obtain reference to the appointment dialog.
        /// Use ui.isAppointmentNew to get whether we are creating or updating an appointment.
        /// </summary>
        public const string AppointmentDialogOpening = "appointmentDialogOpening";

        /// <summary>
        /// Event which is fired after an appointment is edited.
        /// Function takes evt and ui.
        /// Use ui.owner to obtain a reference to the scheduler.
        /// Use ui.appointment to obtain a reference to the edited appointment.
        /// </summary>
        public const string AppointmentEdited = "appointmentEdited";

        /// <summary>
        /// Event which is fired before an appointment is edited.
        /// Function takes evt and ui.
        /// Use ui.owner to obtain a reference to the scheduler.
        /// Use ui.appointment to obtain a reference to the original appointment.
        /// Use ui.newAppointment to obtain a reference to the appointment with the edited values.
        /// </summary>
        public const string AppointmentEditing = "appointmentEditing";

        /// <summary>
        /// Event which is fired when a day is selected from the datepicker calendar.
        /// Function takes evt and ui.
        /// Use ui.owner to obtain a reference to the scheduler.
        /// Use ui.date to obtain a reference to the currently selected date.
        /// </summary>
        public const string DaySelected = "daySelected";

        /// <summary>
        /// Event which is fired after month is changed when using previous and next buttons (fired only in Month View).
        /// Function takes evt and ui.
        /// Use ui.owner to obtain a reference to the scheduler.
        /// Use ui.newSelectedDate to obtain a reference to the newly selected date.
        /// </summary>
        public const string MonthChanged = "monthChanged";

        /// <summary>
        /// Event which is fired before changing the month begins, when using previous and next buttons (fired only in Month View).
        /// Function takes evt and ui.
        /// Use ui.owner to obtain a reference to the scheduler.
        /// Use ui.newSelectedDate to obtain a reference to the newly selected date.
        /// Use ui.currentSelectedDate to obtain a reference to the currently selected date.
        /// </summary>
        public const string MonthChanging = "monthChanging";

        /// <summary>
        /// Event which is fired after rendering of the scheduler has finished.
        /// Function takes evt and ui.
        /// Use ui.owner to obtain a reference to the scheduler that performed the rendering.
        /// </summary>
        public const string Rendered = "rendered";

        /// <summary>
        /// Event which is fired before rendering of the scheduler begins.
        /// Function takes evt and ui.
        /// Use ui.owner to obtain a reference to the scheduler performing the rendering.
        /// </summary>
        public const string Rendering = "rendering";

        /// <summary>
        /// Event which is fired after the view is changed, when using the menu buttons.
        /// Function takes evt and ui.
        /// Use ui.owner to obtain a reference to the scheduler.
        /// Use ui.newSelectedView to obtain a reference to the newly selected view.
        /// </summary>
        public const string ViewChanged = "viewChanged";

        /// <summary>
        /// Event which is fired before the view is changed, when using the menu buttons.
        /// Function takes evt and ui.
        /// Use ui.owner to obtain a reference to the scheduler.
        /// Use ui.currentSelectedView to obtain a reference to the currently selected view.
        /// Use ui.newSelectedView to obtain a reference to the newly selected view.
        /// </summary>
        public const string ViewChanging = "viewChanging";
    }
}