using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using Infragistics.Web.Mvc.Framework;

namespace Infragistics.Web.Mvc
{	
	/// <summary>
	/// wrapper around the grid Updating object
	/// </summary>
	public abstract class BaseGridUpdatingWrapper<T, TOut> :LocalizationFeatureWrapper<T, TOut>
		where T : GridUpdating, new()
		where TOut : BaseGridUpdatingWrapper<T, TOut>
	{
		#region Public properties
		/// <summary>
		/// <see cref="GridUpdating"/>
		/// </summary>
		public T Updating
		{
			get
			{
				return this.f;
			}
		}
		#endregion

		#region Chained Methods
        /// <summary>
        /// <see cref="GridUpdating.Locale"/>
        /// </summary>
        /// <param name="builder"></param>
        /// <returns></returns>
        public TOut Locale(Action<Infragistics.Web.Mvc.Grid.Updating.UpdatingLocaleBuilder<Infragistics.Web.Mvc.Grid.Updating.UpdatingLocale>> builder)
        {
            var b = new Infragistics.Web.Mvc.Grid.Updating.UpdatingLocaleBuilder<Infragistics.Web.Mvc.Grid.Updating.UpdatingLocale>();
            builder(b);
            this.f.Locale = b.Locale;
            return this as TOut;
        }
		/// <summary>
		/// updating column settings 
		/// </summary>
		/// <param name="builder"></param>
		/// <returns></returns>
		public TOut ColumnSettings(Action<ColumnUpdatingSettingBuilder<ColumnUpdatingSetting>> builder)
		{
			var b = new ColumnUpdatingSettingBuilder<ColumnUpdatingSetting>();
			builder(b);
			this.f.ColumnSettings = b.Settings;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="GridUpdating.HorizontalMoveOnEnter"/>
		/// </summary>
		/// <param name="horizontalMoveOnEnter"></param>
		/// <returns></returns>
		public TOut HorizontalMoveOnEnter(bool? horizontalMoveOnEnter)
		{
			this.f.HorizontalMoveOnEnter = horizontalMoveOnEnter;
			return this as TOut;
		}
		/// <summary>
		///   <see cref="GridUpdating.ExcelNavigationMode"/>
		/// </summary>
		/// <param name="excelNavigationMode"></param>
		/// <returns></returns>
		public TOut ExcelNavigationMode(bool? excelNavigationMode)
		{
			this.f.ExcelNavigationMode = excelNavigationMode;
			return this as TOut;
		}
		/// <summary>
		/// Specifies a custom function to be called when AJAX request to the updateUrl option succeeds. 
		/// Receives as argument the data returned by the server
		/// </summary>
		/// <param name="saveChangesSuccessHandler"></param>
		/// <returns></returns>
		public TOut SaveChangesSuccessHandler(string saveChangesSuccessHandler)
		{
			this.f.SaveChangesSuccessHandler = saveChangesSuccessHandler;
			return this as TOut;
		}
		/// <summary>
		/// Specifies a custom function to be called when AJAX request to the updateUrl option fails. 
		/// Receives three arguments - the jqXHR, string describing the type of error and an optional exception object
		/// </summary>
		/// <param name="saveChangesErrorHandler"></param>
		/// <returns></returns>
		public TOut SaveChangesErrorHandler(string saveChangesErrorHandler)
		{
			this.f.SaveChangesErrorHandler = saveChangesErrorHandler;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="GridUpdating.ShowReadonlyEditors"/>
		/// </summary>
		/// <param name="showReadonlyEditors"></param>
		/// <returns></returns>
		public TOut ShowReadonlyEditors(bool? showReadonlyEditors)
		{
			this.f.ShowReadonlyEditors = showReadonlyEditors;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="GridUpdating.SwipeDistance"/>
		/// </summary>
		/// <param name="distance"></param>
		/// <returns></returns>
		public TOut SwipeDistance(string distance)
		{
			this.f.SwipeDistance = distance;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="GridUpdating.WrapAround"/>
		/// </summary>
		/// <param name="wrap"></param>
		/// <returns></returns>
		public TOut WrapAround(bool? wrap)
		{
			this.f.WrapAround = wrap;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="GridUpdating.RowEditDialogOptions"/>
		/// </summary>
		/// <param name="config"></param>
		/// <returns></returns>
		public TOut RowEditDialogOptions(Action<RowEditDialogOptionsWrapper> config)
		{
			var b = new RowEditDialogOptionsWrapper();
			config(b);
			this.f.RowEditDialogOptions = b.RowEditDialogOptions;
			return this as TOut;
		}
		/// <summary>
		/// the edit mode of grid
		/// </summary>
		/// <param name="mode">Edit mode</param>
		/// <returns>this</returns>
		public TOut EditMode(GridEditMode mode)
		{
			this.f.EditMode = mode;
			return this as TOut;
		}
		/// <summary>
		/// the events which trigger start edit mode in grid
		/// </summary>
		/// <param name="triggers">trigger events</param>
		/// <returns>this</returns>
		public TOut StartEditTriggers(GridStartEditTriggers triggers)
		{
			this.f.StartEditTriggers = triggers;
			return this as TOut;
		}
		/// <summary>
		/// disables add-new-row
		/// </summary>
		/// <param name="enable"></param>
		/// <returns>this</returns>
		public TOut EnableAddRow(bool? enable)
		{
			this.f.EnableAddRow = enable;
			return this as TOut;
		}
		/// <summary>
		/// disables delete-row
		/// </summary>
		/// <param name="enable"></param>
		/// <returns>this</returns>
		public TOut EnableDeleteRow(bool? enable)
		{
			this.f.EnableDeleteRow = enable;
			return this as TOut;
		}
		/// <summary>
		/// hides Done and Cancel buttons
		/// </summary>
		/// <param name="enable"></param>
		/// <returns>this</returns>
		public TOut ShowDoneCancelButtons(bool? enable)
		{
			this.f.ShowDoneCancelButtons = enable;
			return this as TOut;
		}
		/// <summary>
		/// enables validation for all editors
		/// </summary>
		/// <param name="enable"></param>
		/// <returns>this</returns>
		public TOut Validation(bool? enable)
		{
			this.f.Validation = enable;
			return this as TOut;
		}
		/// <summary>
		/// value false will disable exception, which is raised when grid has pending transactions and may fail to render data correctly.
		/// </summary>
		/// <param name="enable"></param>
		/// <returns>this</returns>
		public TOut EnableDataDirtyException(bool? enable)
		{
			this.f.EnableDataDirtyException = enable;
			return this as TOut;
		}
		/// <summary>
		/// 
		/// </summary>
		/// <param name="inherit"></param>
		/// <returns></returns>
		public TOut Inherit(bool? inherit)
		{
			this.f.Inherit = inherit;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="GridUpdating.DialogWidget"/>
		/// </summary>
		/// <param name="dialogWidget"></param>
		/// <returns></returns>
		public TOut DialogWidget(string dialogWidget)
		{
			this.f.DialogWidget = dialogWidget;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="clientEvents"></param>
		/// <returns></returns>
		public TOut ClientEvents(Dictionary<string, string> clientEvents)
		{
			this.f.ClientEvents = clientEvents;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.AddClientEvent"/>
		/// </summary>
		/// <param name="eventName"></param>
		/// <param name="eventHandler"></param>
		/// <returns></returns>
		public TOut AddClientEvent(string eventName, string eventHandler)
		{
			this.f.AddClientEvent(eventName, eventHandler);
			return this as TOut;
		}
		#endregion

	}
}