using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{	
	/// <summary>
	/// wrapper around the grid Updating object
	/// </summary>
	public abstract class BaseGridUpdatingWrapper<T, TOut>
		where T : GridUpdating, new()
		where TOut : BaseGridUpdatingWrapper<T, TOut>
	{
		#region Members
		internal T u = new T();
		#endregion //Members

		#region Public properties
		/// <summary>
		/// <see cref="GridUpdating"/>
		/// </summary>
		public T Updating
		{
			get
			{
				return this.u;
			}
		}
		#endregion

		#region Chained Methods
		/// <summary>
		/// updating column settings 
		/// </summary>
		/// <param name="builder"></param>
		/// <returns></returns>
		public TOut ColumnSettings(Action<ColumnUpdatingSettingBuilder<ColumnUpdatingSetting>> builder)
		{
			var b = new ColumnUpdatingSettingBuilder<ColumnUpdatingSetting>();
			builder(b);
			u.ColumnSettings = b.Settings;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="GridUpdating.HorizontalMoveOnEnter"/>
		/// </summary>
		/// <param name="horizontalMoveOnEnter"></param>
		/// <returns></returns>
		public TOut HorizontalMoveOnEnter(bool? horizontalMoveOnEnter)
		{
			u.HorizontalMoveOnEnter = horizontalMoveOnEnter;
			return this as TOut;
		}
		/// <summary>
		///   <see cref="GridUpdating.ExcelNavigationMode"/>
		/// </summary>
		/// <param name="excelNavigationMode"></param>
		/// <returns></returns>
		public TOut ExcelNavigationMode(bool? excelNavigationMode)
		{
			u.ExcelNavigationMode = excelNavigationMode;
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
			u.SaveChangesSuccessHandler = saveChangesSuccessHandler;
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
			u.SaveChangesErrorHandler = saveChangesErrorHandler;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="GridUpdating.ShowReadonlyEditors"/>
		/// </summary>
		/// <param name="showReadonlyEditors"></param>
		/// <returns></returns>
		public TOut ShowReadonlyEditors(bool? showReadonlyEditors)
		{
			u.ShowReadonlyEditors = showReadonlyEditors;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="GridUpdating.SwipeDistance"/>
		/// </summary>
		/// <param name="distance"></param>
		/// <returns></returns>
		public TOut SwipeDistance(string distance)
		{
			u.SwipeDistance = distance;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="GridUpdating.WrapAround"/>
		/// </summary>
		/// <param name="wrap"></param>
		/// <returns></returns>
		public TOut WrapAround(bool? wrap)
		{
			u.WrapAround = wrap;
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
			u.RowEditDialogOptions = b.RowEditDialogOptions;
			return this as TOut;
		}
		/// <summary>
		/// the edit mode of grid
		/// </summary>
		/// <param name="mode">Edit mode</param>
		/// <returns>this</returns>
		public TOut EditMode(GridEditMode mode)
		{
			u.EditMode = mode;
			return this as TOut;
		}
		/// <summary>
		/// the events which trigger start edit mode in grid
		/// </summary>
		/// <param name="triggers">trigger events</param>
		/// <returns>this</returns>
		public TOut StartEditTriggers(GridStartEditTriggers triggers)
		{
			u.StartEditTriggers = triggers;
			return this as TOut;
		}
		/// <summary>
		/// disables add-new-row
		/// </summary>
		/// <param name="enable"></param>
		/// <returns>this</returns>
		public TOut EnableAddRow(bool? enable)
		{
			u.EnableAddRow = enable;
			return this as TOut;
		}
		/// <summary>
		/// disables delete-row
		/// </summary>
		/// <param name="enable"></param>
		/// <returns>this</returns>
		public TOut EnableDeleteRow(bool? enable)
		{
			u.EnableDeleteRow = enable;
			return this as TOut;
		}
		/// <summary>
		/// hides Done and Cancel buttons
		/// </summary>
		/// <param name="enable"></param>
		/// <returns>this</returns>
		public TOut ShowDoneCancelButtons(bool? enable)
		{
			u.ShowDoneCancelButtons = enable;
			return this as TOut;
		}
		/// <summary>
		/// enables validation for all editors
		/// </summary>
		/// <param name="enable"></param>
		/// <returns>this</returns>
		public TOut Validation(bool? enable)
		{
			u.Validation = enable;
			return this as TOut;
		}
		/// <summary>
		/// value false will disable exception, which is raised when grid has pending transactions and may fail to render data correctly.
		/// </summary>
		/// <param name="enable"></param>
		/// <returns>this</returns>
		public TOut EnableDataDirtyException(bool? enable)
		{
			u.EnableDataDirtyException = enable;
			return this as TOut;
		}
		/// <summary>
		/// text for Done button
		/// </summary>
		/// <param name="text">Text for Done button</param>
		/// <returns>this</returns>
		public TOut DoneLabel(string text)
		{
			u.DoneLabel = text;
			return this as TOut;
		}
		/// <summary>
		/// tooltip for Done button
		/// </summary>
		/// <param name="text">Tooltip for Done button</param>
		/// <returns>this</returns>
		public TOut DoneTooltip(string text)
		{
			u.DoneTooltip = text;
			return this as TOut;
		}
		/// <summary>
		/// text for Cancel button
		/// </summary>
		/// <param name="text">Text for Cancel button</param>
		/// <returns>this</returns>
		public TOut CancelLabel(string text)
		{
			u.CancelLabel = text;
			return this as TOut;
		}
		/// <summary>
		/// tooltip for Cancel button
		/// </summary>
		/// <param name="text">Tooltip for Cancel button</param>
		/// <returns>this</returns>
		public TOut CancelTooltip(string text)
		{
			u.CancelTooltip = text;
			return this as TOut;
		}
		/// <summary>
		/// text for add-new-row button
		/// </summary>
		/// <param name="text">Text for add-new-row button</param>
		/// <returns>this</returns>
		public TOut AddRowLabel(string text)
		{
			u.AddRowLabel = text;
			return this as TOut;
		}
		/// <summary>
		/// tooltip for add-new-row button
		/// </summary>
		/// <param name="text">Tooltip for add-new-row button</param>
		/// <returns>this</returns>
		public TOut AddRowTooltip(string text)
		{
			u.AddRowTooltip = text;
			return this as TOut;
		}
		/// <summary>
		/// text for delete-row button
		/// </summary>
		/// <param name="text">Text for delete-row button</param>
		/// <returns>this</returns>
		public TOut DeleteRowLabel(string text)
		{
			u.DeleteRowLabel = text;
			return this as TOut;
		}
		/// <summary>
		/// tooltip for delete-row button
		/// </summary>
		/// <param name="text">Tooltip for delete-row button</param>
		/// <returns>this</returns>
		public TOut DeleteRowTooltip(string text)
		{
			u.DeleteRowTooltip = text;
			return this as TOut;
		}
		/// <summary>
		/// 
		/// </summary>
		/// <param name="inherit"></param>
		/// <returns></returns>
		public TOut Inherit(bool? inherit)
		{
			u.Inherit = inherit;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="GridUpdating.DialogWidget"/>
		/// </summary>
		/// <param name="dialogWidget"></param>
		/// <returns></returns>
		public TOut DialogWidget(string dialogWidget)
		{
			u.DialogWidget = dialogWidget;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="clientEvents"></param>
		/// <returns></returns>
		public TOut ClientEvents(Dictionary<string, string> clientEvents)
		{
			u.ClientEvents = clientEvents;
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
			u.AddClientEvent(eventName, eventHandler);
			return this as TOut;
		}
		#endregion

	}
}