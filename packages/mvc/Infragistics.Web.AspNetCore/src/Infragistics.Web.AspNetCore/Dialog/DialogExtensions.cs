#region using
using Microsoft.AspNetCore.Mvc.Rendering;
using System;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Html;
#endregion

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Helpers to create igDialog.
	/// </summary>
	public partial class InfragisticsSuite<TModel>
	{
		#region DialogWrapper
		/// <summary>
		/// Helper to configure igDialog widget.
		/// </summary>
		/// <returns>New instance of DialogWrapper</returns>
		public DialogWrapper Dialog()
		{
			return new DialogWrapper(this.Helper);
		}
		/// <summary>
		/// Helper to configure igDialog widget.
		/// </summary>
		/// <param name="contentID">Setter for the ContentID property. The id of html element which is used as content for the dialog.</param>
		/// <returns>New instance of DialogWrapper</returns>
		public DialogWrapper Dialog(string contentID)
		{
			DialogWrapper wrapper = new DialogWrapper(this.Helper);
			if (!string.IsNullOrEmpty(contentID))
				wrapper.ContentID(contentID);
			return wrapper;
		}
		/// <summary>
		/// Helper to configure igDialog widget.
		/// </summary>
		/// <param name="contentID">Setter for the ContentID property. The id of html element which is used as content for the dialog.</param>
		/// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
		/// <returns>New instance of DialogWrapper</returns>
		public DialogWrapper Dialog(string contentID, System.Collections.Generic.IDictionary<string, object> htmlAttributes)
		{
			DialogWrapper wrapper = new DialogWrapper(this.Helper);
			if (!string.IsNullOrEmpty(contentID))
				wrapper.ContentID(contentID);
			if (htmlAttributes != null)
				wrapper.HtmlAttributes(htmlAttributes);
			return wrapper;
		}
		/// <summary>
		/// Helper to configure and render igDialog widget, which supports persistence of state, size, zIndex and position after postback.
		/// </summary>
		/// <param name="contentID">Setter for the ContentID property. The id of html element which is used as content for the dialog.</param>
		/// <param name="persistenceInputName">The name of hidden INPUT, which will enable persistence from client</param>
		/// <returns>New instance of DialogWrapper</returns>
		public DialogWrapper Dialog(string contentID, string persistenceInputName)
		{
			return this.Dialog(contentID, persistenceInputName, null, null, null, null, null, null, null);
		}
		/// <summary>
		/// Helper to configure and render igDialog widget, which supports persistence of state, size, zIndex and position after postback.
		/// </summary>
		/// <param name="contentID">Setter for the ContentID property. The id of html element which is used as content for the dialog.</param>
		/// <param name="persistenceInputName">The name of hidden INPUT, which will enable persistence from client</param>
		/// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
		/// <returns>New instance of DialogWrapper</returns>
		public DialogWrapper Dialog(string contentID, string persistenceInputName, System.Collections.Generic.IDictionary<string, object> htmlAttributes)
		{
			return this.Dialog(contentID, persistenceInputName, htmlAttributes, null, null, null, null, null, null);
		}
		/// <summary>
		/// Helper to configure and render igDialog widget, which supports persistence of state, size, zIndex and position after postback.<br></br>
		/// That allows to set initial value for state of dialog.
		/// </summary>
		/// <param name="contentID">Setter for the ContentID property. The id of html element which is used as content for the dialog.</param>
		/// <param name="persistenceInputName">The name of hidden INPUT, which will enable persistence from client</param>
		/// <param name="initialState">Initial state of dialog</param>
		/// <returns></returns>
		public DialogWrapper Dialog(string contentID, string persistenceInputName, DialogState initialState)
		{
			return this.Dialog(contentID, persistenceInputName, null, null, null, null, initialState, null, null);
		}
		/// <summary>
		/// Helper to configure and render igDialog widget, which supports persistence of state, size, zIndex and position after postback.<br></br>
		/// That allows to set initial values for persisting properties of dialog.
		/// </summary>
		/// <param name="contentID">Setter for the ContentID property. The id of html element which is used as content for the dialog.</param>
		/// <param name="persistenceInputName">The name of hidden INPUT, which will enable persistence from client</param>
		/// <param name="initialPosition">Initial value for position (left, top corner) of dialog on screen. Example: "[200, 300]"</param>
		/// <param name="initialWidth">Initial width of dialog</param>
		/// <param name="initialHeight">Initial height of dialog</param>
		/// <param name="initialState">Initial state of dialog</param>
		/// <returns></returns>
		public DialogWrapper Dialog(string contentID, string persistenceInputName, string initialPosition, string initialWidth, string initialHeight, DialogState? initialState)
		{
			return this.Dialog(contentID, persistenceInputName, null, initialPosition, initialWidth, initialHeight, initialState, null, null);
		}
		/// <summary>
		/// Helper to configure and render igDialog widget, which supports persistence of state, size, zIndex and position after postback.<br></br>
		/// That allows to set initial values for persisting properties of dialog.
		/// </summary>
		/// <param name="contentID">Setter for the ContentID property. The id of html element which is used as content for the dialog.</param>
		/// <param name="persistenceInputName">The name of hidden INPUT, which will enable persistence from client</param>
		/// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
		/// <param name="initialPosition">Initial value for position (left, top corner) of dialog on screen. Example: "[200, 300]"</param>
		/// <param name="initialWidth">Initial width of dialog</param>
		/// <param name="initialHeight">Initial height of dialog</param>
		/// <param name="initialState">Initial state of dialog</param>
		/// <param name="initialPinned">Initial pinned state of dialog</param>
		/// <param name="initialZIndex">Initial ZIndex of dialog</param>
		/// <returns></returns>
		public DialogWrapper Dialog(string contentID, string persistenceInputName, System.Collections.Generic.IDictionary<string, object> htmlAttributes, string initialPosition, string initialWidth, string initialHeight, DialogState? initialState, bool? initialPinned, int? initialZIndex)
		{
			DialogWrapper wrapper = new DialogWrapper(this.Helper);
			if (!string.IsNullOrEmpty(contentID))
				wrapper.ContentID(contentID);
			this.FixViewState(wrapper.Model, persistenceInputName, initialPosition, initialWidth, initialHeight, initialState, initialPinned, initialZIndex);
			if (htmlAttributes != null)
				wrapper.HtmlAttributes(htmlAttributes);
			return wrapper;
		}
		#endregion

		#region HtmlString
		/// <summary>
		/// Helper to configure and render igDialog.
		/// </summary>
		/// <param name="model">Instance of DialogModel</param>
		/// <returns>String that represents control</returns>
		public HtmlString Dialog(DialogModel model)
		{
			if (model == null)
				throw new System.ArgumentNullException("model");
			return new HtmlString(new DialogRenderer(this.Helper, model).Render());
		}
		/// <summary>
		/// Helper to configure and render igDialog widget, which supports persistence of state, size, zIndex and position after postback.<br></br>
		/// Note: if a property is set within DialogModel, then that has priority over client value.
		/// </summary>
		/// <param name="model">Instance of DialogModel</param>
		/// <param name="persistenceInputName">The name of hidden INPUT, which will enable persistence from client.</param>
		/// <returns>String that represents control</returns>
		public HtmlString Dialog(DialogModel model, string persistenceInputName)
		{
			return this.Dialog(model, persistenceInputName, null, null, null, null, null, null);
		}
		/// <summary>
		/// Helper to configure and render igDialog widget, which supports persistence of state, size, zIndex and position after postback.<br></br>
		/// Note: if a property is set within DialogModel, then that has priority over client value.
		/// </summary>
		/// <param name="model">Instance of DialogModel</param>
		/// <param name="persistenceInputName">The name of hidden INPUT, which will enable persistence from client.</param>
		/// <param name="initialState">Initial state of dialog</param>
		/// <returns>String that represents control</returns>
		public HtmlString Dialog(DialogModel model, string persistenceInputName, DialogState initialState)
		{
			return this.Dialog(model, persistenceInputName, null, null, null, initialState, null, null);
		}
		/// <summary>
		/// Helper to configure and render igDialog widget, which supports persistence of state, size, zIndex and position after postback.<br></br>
		/// Note: if a property is set within DialogModel, then that has priority over client and initial values.
		/// </summary>
		/// <param name="model">Instance of DialogModel</param>
		/// <param name="persistenceInputName">The name of hidden INPUT, which will enable persistence from client.</param>
		/// <param name="initialPosition">Initial value for position (left, top corner) of dialog on screen. Example: "[200, 300]"</param>
		/// <param name="initialWidth">Initial width of dialog</param>
		/// <param name="initialHeight">Initial height of dialog</param>
		/// <param name="initialState">Initial state of dialog</param>
		/// <param name="initialPinned">Initial pinned state of dialog</param>
		/// <param name="initialZIndex">Initial ZIndex of dialog</param>
		/// <returns>String that represents control</returns>
		public HtmlString Dialog(DialogModel model, string persistenceInputName, string initialPosition, string initialWidth, string initialHeight, DialogState? initialState, bool? initialPinned, int? initialZIndex)
		{
			if (model == null)
				throw new System.ArgumentNullException("model");
			this.FixViewState(model, persistenceInputName, initialPosition, initialWidth, initialHeight, initialState, initialPinned, initialZIndex);
			return new HtmlString(new DialogRenderer(this.Helper, model).Render());
		}
		#endregion

		#region FixViewState
		private void FixViewState(DialogModel model, string name, string initialPosition, string initialWidth, string initialHeight, DialogState? initialState, bool? initialPinned, int? initialZIndex)
		{
			if (string.IsNullOrEmpty(name))
				return;
			IFormCollection form = null;
			try
			{    
                form = this.Helper.ViewContext.HttpContext.Request.Form;
			}
			catch (Exception)
			{
			}
			string val = null;
			if (form != null)
			{
				model.SetInputName(name);
				val = form[name];
			}
			if (val == null)
			{
				if (!string.IsNullOrEmpty(initialPosition))
					model.Position = initialPosition;
				if (!string.IsNullOrEmpty(initialWidth))
					model.Width = initialWidth;
				if (!string.IsNullOrEmpty(initialHeight))
					model.Height = initialHeight;
				if (initialState.HasValue)
					model.State = initialState;
				if (initialPinned.HasValue)
					model.Pinned = initialPinned;
				if (initialZIndex.HasValue)
					model.ZIndex = initialZIndex;
				return;
			}
			string[] vals = val.Split(':');
			int x, y, iVal, i = vals.Length;
			while (i-- > 0)
			{
				if (string.IsNullOrEmpty(vals[i]))
					continue;
				val = vals[i].Substring(1);
				switch (vals[i][0])
				{
					case 's':
						// summ of pinned(10) with state (0-3)
						if (int.TryParse(val, out iVal))
						{
							if (!model.State.HasValue)
								model.State = (DialogState)(iVal % 10);
							if (!model.Pinned.HasValue)
								model.Pinned = iVal > 9;
						}
						break;
					case 'w':
						if (string.IsNullOrEmpty(model.Width))
							model.Width = val;
						break;
					case 'h':
						if (string.IsNullOrEmpty(model.Height))
							model.Height = val;
						break;
					case 'z':
						if (!model.ZIndex.HasValue && int.TryParse(val, out iVal))
							model.ZIndex = iVal;
						break;
					case 'p':
						string[] xy = val.Split(',');
						string pos = model.Position;
						if ((string.IsNullOrEmpty(pos) || pos.Equals("null")) && xy.Length == 2 && int.TryParse(xy[0], out x) && int.TryParse(xy[1], out y))
							model.SetLeftTop(x, y);
						break;
				}
			}
		}
		#endregion
	}
}