#region using
using System;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Html;
#endregion

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Wrapper for <see cref="DialogModel"/> model.
	/// </summary>
	public class DialogWrapper
	{
		#region Members
		private IHtmlHelper _helper;
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="helper"></param>
		public DialogWrapper(IHtmlHelper helper)
		{
			this._helper = helper;
			this.Model = new DialogModel();
		}
		#endregion

		#region Properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public DialogModel Model { get; set; }
		#endregion

		#region Setters (Chaining): string
		/// <summary>
		/// <see cref="DialogModel.ID"/>
		/// </summary>
		/// <param name="id"></param>
		/// <returns></returns>
		public DialogWrapper ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.ContentJquerySelector"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper ContentJquerySelector(string value)
		{
			this.Model.ContentJquerySelector = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.ContentID"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper ContentID(string value)
		{
			this.Model.ContentID = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.ContentHTML"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper ContentHTML(string value)
		{
			this.Model.ContentHTML = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.ImageClass"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper ImageClass(string value)
		{
			this.Model.ImageClass = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.HeaderText"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper HeaderText(string value)
		{
			this.Model.HeaderText = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.FooterText"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper FooterText(string value)
		{
			this.Model.FooterText = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.Container"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper Container(string value)
		{
			this.Model.Container = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.Height"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper Height(string value)
		{
			this.Model.Height = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.Width"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper Width(string value)
		{
			this.Model.Width = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.OpenAnimation"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper OpenAnimation(string value)
		{
			this.Model.OpenAnimation = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.CloseAnimation"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper CloseAnimation(string value)
		{
			this.Model.CloseAnimation = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.CloseButtonTitle"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper CloseButtonTitle(string value)
		{
			this.Model.CloseButtonTitle = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.MinimizeButtonTitle"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper MinimizeButtonTitle(string value)
		{
			this.Model.MinimizeButtonTitle = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.MaximizeButtonTitle"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper MaximizeButtonTitle(string value)
		{
			this.Model.MaximizeButtonTitle = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.PinButtonTitle"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper PinButtonTitle(string value)
		{
			this.Model.PinButtonTitle = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.UnpinButtonTitle"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper UnpinButtonTitle(string value)
		{
			this.Model.UnpinButtonTitle = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.RestoreButtonTitle"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper RestoreButtonTitle(string value)
		{
			this.Model.RestoreButtonTitle = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.DialogClass"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper DialogClass(string value)
		{
			this.Model.DialogClass = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.TemporaryUrl"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper TemporaryUrl(string value)
		{
			this.Model.TemporaryUrl = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.Position"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper Position(string value)
		{
			this.Model.Position = value;
			return this;
		}
		#endregion

		#region Setters (Chaining): bool
		/// <summary>
		/// <see cref="DialogModel.Pinned"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper Pinned(bool? value)
		{
			this.Model.Pinned = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.ShowCloseButton"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper ShowCloseButton(bool? value)
		{
			this.Model.ShowCloseButton = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.ShowMaximizeButton"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper ShowMaximizeButton(bool? value)
		{
			this.Model.ShowMaximizeButton = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.ShowMinimizeButton"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper ShowMinimizeButton(bool? value)
		{
			this.Model.ShowMinimizeButton = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.ShowPinButton"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper ShowPinButton(bool? value)
		{
			this.Model.ShowPinButton = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.PinOnMinimized"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper PinOnMinimized(bool? value)
		{
			this.Model.PinOnMinimized = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.ShowHeader"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper ShowHeader(bool? value)
		{
			this.Model.ShowHeader = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.ShowFooter"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper ShowFooter(bool? value)
		{
			this.Model.ShowFooter = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.Resizable"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper Resizable(bool? value)
		{
			this.Model.Resizable = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.Draggable"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper Draggable(bool? value)
		{
			this.Model.Draggable = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.Modal"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper Modal(bool? value)
		{
			this.Model.Modal = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.TrackFocus"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper TrackFocus(bool? value)
		{
			this.Model.TrackFocus = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.EnableHeaderFocus"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper EnableHeaderFocus(bool? value)
		{
			this.Model.EnableHeaderFocus = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.CloseOnEscape"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper CloseOnEscape(bool? value)
		{
			this.Model.CloseOnEscape = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.EnableDblclick"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper EnableDblclick(bool? value)
		{
			this.Model.EnableDblclick = value;
			return this;
		}
		#endregion

		#region Setters (Chaining): int
		/// <summary>
		/// <see cref="DialogModel.MinWidth"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper MinWidth(int? value)
		{
			this.Model.MinWidth = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.MaxWidth"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper MaxWidth(int? value)
		{
			this.Model.MaxWidth = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.MinHeight"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper MinHeight(int? value)
		{
			this.Model.MinHeight = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.MaxHeight"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper MaxHeight(int? value)
		{
			this.Model.MaxHeight = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.TabIndex"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper TabIndex(int? value)
		{
			this.Model.TabIndex = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.ZIndex"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper ZIndex(int? value)
		{
			this.Model.ZIndex = value;
			return this;
		}
		#endregion

		#region Setters (Chaining): enum, IDictionary<string, object>
		/// <summary>
		/// <see cref="DialogModel.State"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper State(DialogState? value)
		{
			this.Model.State = value;
			return this;
		}

		/// <summary>
		/// <see cref="DialogModel.HtmlAttributes"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public DialogWrapper HtmlAttributes(IDictionary<string, object> value)
		{
			this.Model.HtmlAttributes = value;
			return this;
		}
		#endregion

		#region Setters (Chaining): int, int
		/// <summary>
		/// <see cref="DialogModel.SetLeftTop"/>
		/// </summary>
		/// <param name="left"></param>
		/// <param name="top"></param>
		/// <returns></returns>
		public DialogWrapper SetLeftTop(int left, int top)
		{
			this.Model.SetLeftTop(left, top);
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
		public DialogWrapper ClientEvents(Dictionary<string, string> events)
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
		public DialogWrapper AddClientEvent(string eventName, string jsFunction)
		{
			this.Model.AddClientEvent(eventName, jsFunction);
			return this;
		}
		#endregion

		#region Methods
		/// <summary>
		/// Render the dialog widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <param name="useExistingElement">if set to <c>true</c> will render on the existing element with the corresponding ID instead of creating new element with the ID</param>
		/// <returns>A HTML which creates dialog.</returns>
		public HtmlString Render(bool useExistingElement = false)
		{
			return new HtmlString(new DialogRenderer(this._helper, this.Model).Render(useExistingElement));
		}
		#endregion
	}
}