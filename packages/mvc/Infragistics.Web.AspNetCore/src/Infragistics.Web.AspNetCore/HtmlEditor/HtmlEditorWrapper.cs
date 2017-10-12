using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using Infragistics.Web.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Html;

namespace Infragistics.Web.Mvc
{	
	/// <summary>
	/// Wrapper for <see cref="HtmlEditorModel"/>
	/// </summary>
	public class HtmlEditorWrapper
	{
		#region Members
		private IHtmlHelper _helper;
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public HtmlEditorModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="helper"></param>
		public HtmlEditorWrapper(IHtmlHelper helper)
		{
			this._helper = helper;
			this.Model = new HtmlEditorModel();
		}
		#endregion //Constructor

		#region Setters
		/// <summary>
		/// <see cref="HtmlEditorModel.ToolbarSettings"/>
		/// </summary>
		/// <param name="builderAction"></param>
		/// <returns><see cref="HtmlEditorWrapper"/></returns>
		public HtmlEditorWrapper ToolbarSettings(Action<ToolbarBuilder> builderAction)
		{
			ToolbarBuilder builder = new ToolbarBuilder(this.Model.ToolbarSettings);
			builderAction(builder);
			return this;
		}

		/// <summary>
		/// <see cref="HtmlEditorModel.CustomToolbars"/>
		/// </summary>
		/// <param name="builderAction"></param>
		/// <returns><see cref="HtmlEditorWrapper"/></returns>
		public HtmlEditorWrapper CustomToolbars(Action<CustomToolbarBuilder> builderAction)
		{
			CustomToolbarBuilder builder = new CustomToolbarBuilder(this.Model.CustomToolbars);
			builderAction(builder);
			return this;
		}

		/// <summary>
		/// <see cref="HtmlEditorModel.ID"/>
		/// </summary>
		/// <param name="id"></param>
		/// <returns><see cref="HtmlEditorWrapper"/></returns>
		public HtmlEditorWrapper ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

        /// <summary>
        /// <see cref="HtmlEditorModel.HtmlAttributes"/>
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public HtmlEditorWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
        {
            this.Model.HtmlAttributes = htmlAttributes;
            return this;
        }

		/// <summary>
		/// <see cref="HtmlEditorModel.Width"/>
		/// </summary>
		/// <param name="width"></param>
		/// <returns><see cref="HtmlEditorWrapper"/></returns>
		public HtmlEditorWrapper Width(string width)
		{
			this.Model.Width = width;
			return this;
		}

		/// <summary>
		/// <see cref="HtmlEditorModel.Height"/>
		/// </summary>
		/// <param name="height"></param>
		/// <returns><see cref="HtmlEditorWrapper"/></returns>
		public HtmlEditorWrapper Height(string height)
		{
			this.Model.Height = height;
			return this;
		}

		/// <summary>
		/// <see cref="HtmlEditorModel.ShowFormattingToolbar"/>
		/// </summary>
		/// <param name="showFormattingToolbar"></param>
		/// <returns><see cref="HtmlEditorWrapper"/></returns>
		public HtmlEditorWrapper ShowFormattingToolbar(bool? showFormattingToolbar)
		{
			this.Model.ShowFormattingToolbar = showFormattingToolbar;
			return this;
		}

		/// <summary>
		/// <see cref="HtmlEditorModel.ShowTextToolbar"/>
		/// </summary>
		/// <param name="showTextToolbar"></param>
		/// <returns><see cref="HtmlEditorWrapper"/></returns>
		public HtmlEditorWrapper ShowTextToolbar(bool? showTextToolbar)
		{
			this.Model.ShowTextToolbar = showTextToolbar;
			return this;
		}

		/// <summary>
		/// <see cref="HtmlEditorModel.ShowInsertObjectToolbar"/>
		/// </summary>
		/// <param name="showInsertObjectToolbar"></param>
		/// <returns><see cref="HtmlEditorWrapper"/></returns>
		public HtmlEditorWrapper ShowInsertObjectToolbar(bool? showInsertObjectToolbar)
		{
			this.Model.ShowInsertObjectToolbar = showInsertObjectToolbar;
			return this;
		}

		/// <summary>
		/// <see cref="HtmlEditorModel.ShowCopyPasteToolbar"/>
		/// </summary>
		/// <param name="showCopyPasteToolbar"></param>
		/// <returns><see cref="HtmlEditorWrapper"/></returns>
		public HtmlEditorWrapper ShowCopyPasteToolbar(bool? showCopyPasteToolbar)
		{
			this.Model.ShowCopyPasteToolbar = showCopyPasteToolbar;
			return this;
		}

		/// <summary>
		/// <see cref="HtmlEditorModel.InputName"/>
		/// </summary>
		/// <param name="inputName"></param>
		/// <returns><see cref="HtmlEditorWrapper"/></returns>
		public HtmlEditorWrapper InputName(string inputName)
		{
			this.Model.InputName = inputName;
			return this;
		}

        /// <summary>
        /// <see cref="HtmlEditorModel.Value"/>
        /// </summary>
        /// <param name="value"></param>
        /// <returns><see cref="HtmlEditorWrapper"/></returns>
        public HtmlEditorWrapper Value(string value)
        {
            this.Model.Value = value;
            return this;
        }

        /// <summary>
        /// Sets the html editor <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
        /// </summary>
        /// <param name="clientEvents">The client events.</param>
        /// <returns>self</returns>
        public HtmlEditorWrapper ClientEvents(Dictionary<string, string> clientEvents)
        {
            this.Model.ClientEvents = clientEvents;
            return this;
        }

        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.AddClientEvent"/>
        /// </summary>
        /// <param name="eventName">Name of the event.</param>
        /// <param name="eventHandler">The event handler.</param>
        /// <returns>self</returns>
        public HtmlEditorWrapper AddClientEvent(string eventName, string eventHandler)
        {
            this.Model.AddClientEvent(eventHandler, eventHandler);
            return this;
        }

		#endregion

		#region Public Methods
		/// <summary>
		/// Render the html editor widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <returns>A HTML div with a script tag bellow it that adds the html editor widget to the div.</returns>
		public HtmlString Render()
		{
			return new HtmlString(new HtmlEditorRenderer(this._helper, this.Model).Render());
		}
		#endregion // Public Methods
	}
}