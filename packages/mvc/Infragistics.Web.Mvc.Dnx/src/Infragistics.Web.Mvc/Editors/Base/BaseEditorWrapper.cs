using Microsoft.AspNetCore.Html;
using Microsoft.AspNetCore.Mvc.Rendering;
using System;
using System.Collections.Generic;
using System.Linq;



namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Base class for Editor MVC Chaining helpers.
    /// </summary>
    /// <typeparam name="T">The Model to use, derived from <see cref="BaseEditorModel"/>.</typeparam>
    /// <typeparam name="TOut">Chaining methods type, matching the derived wrapper type.</typeparam>
    public abstract class BaseEditorWrapper<T, TOut>  
            where T : BaseEditorModel, new()
            where TOut : BaseEditorWrapper<T, TOut>
    {
        #region Members
		internal IHtmlHelper _helper;
		#endregion

		#region Properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
        public T Model { get; set; }
		#endregion

        #region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="helper"></param>
        public BaseEditorWrapper(IHtmlHelper helper)
		{
			this._helper = helper;
            this.Model = new T();
		}
        #endregion

        #region Setters (Chaining): string/int

        /// <summary>
        /// <see cref="BaseEditorModel.ID"/>
        /// </summary>
        /// <param name="id"></param>
        /// <returns></returns>
        public TOut ID(string id)
		{
			this.Model.ID = id;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="BaseEditorModel.InputName"/>
		/// </summary>
        /// <param name="inputName"></param>
		/// <returns></returns>
        public TOut InputName(string inputName)
		{
            this.Model.InputName = inputName;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="BaseEditorModel.Width"/>
        /// </summary>
        /// <param name="width"></param>
        /// <returns></returns>
        public TOut Width(string width)
        {
            this.Model.Width = width;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="BaseEditorModel.Height"/>
        /// </summary>
        /// <param name="height"></param>
        /// <returns></returns>
        public TOut Height(string height)
        {
            this.Model.Height = height;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="BaseEditorModel.TabIndex"/>
        /// </summary>
        /// <param name="value"></param>
        /// <returns></returns>
        public TOut TabIndex(int? value)
        {
            this.Model.TabIndex = value;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="BaseEditorModel.Width"/>
        /// </summary>
        /// <param name="width"></param>
        /// <returns></returns>
        public TOut Width(int width)
        {
            this.Model.Width = Convert.ToString(width);
            return this as TOut;
        }

        /// <summary>
        /// <see cref="BaseEditorModel.Height"/>
        /// </summary>
        /// <param name="height"></param>
        /// <returns></returns>
        public TOut Height(int height)
        {
            this.Model.Height = Convert.ToString(height);
            return this as TOut;
        }
        #endregion //Setters (Chaining): string/int


        #region Setters (Chaining): bool
        /// <summary>
        /// <see cref="BaseEditorModel.AllowNullValue"/>
        /// </summary>
        /// <param name="value"></param>
        /// <returns></returns>
        public TOut AllowNullValue(bool value)
        {
            this.Model.AllowNullValue = value;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="BaseEditorModel.ReadOnly"/>
        /// </summary>
        /// <param name="value"></param>
        /// <returns></returns>
        public TOut ReadOnly(bool value)
        {
            this.Model.ReadOnly = value;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="BaseEditorModel.ReadOnly"/>
        /// </summary>
        /// <param name="value"></param>
        /// <returns></returns>
        public TOut Disabled(bool value)
        {
            this.Model.Disabled = value;
            return this as TOut;
        }

        #endregion //Setters (Chaining): bool


        #region Setters (Chaining): objects
        /// <summary>
        /// <see cref="BaseEditorModel.NullValue"/>
        /// </summary>
        /// <param name="value"></param>
        /// <returns></returns>
        public TOut NullValue(object value)
        {
            this.Model.NullValue = value;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="BaseEditorModel.Value"/>
        /// </summary>
        /// <param name="value"></param>
        /// <returns></returns>
        public TOut Value(object value)
        {
            this.Model.Value = value;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="BaseEditorModel.HtmlAttributes"/>
        /// </summary>
        /// <param name="values"></param>
        /// <returns></returns>
        public TOut HtmlAttributes(IDictionary<string,object> values)
        {
            this.Model.HtmlAttributes = values;
            return this as TOut;
        }
        /// <summary>
        /// <see cref="BaseEditorModel.ValidatorOptions"/>
        /// </summary>
        /// <param name="action"></param>
        /// <returns></returns>
        public TOut ValidatorOptions(Action<EditorValidatorOptionsWrapper> action)
        {
            if (action != null)
            {
                EditorValidatorOptionsWrapper wrapper = new EditorValidatorOptionsWrapper(this.Model.ValidatorOptions);
                action(wrapper);
            }
            return this as TOut;
        }
        #endregion //Setters (Chaining): objects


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
        public TOut ClientEvents(Dictionary<string, string> events)
        {
            this.Model.ClientEvents = events;
            return this as TOut;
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
        public TOut AddClientEvent(string eventName, string jsFunction)
        {
            this.Model.AddClientEvent(eventName, jsFunction);
            return this as TOut;
        }
        #endregion

        #region Methods
        /// <summary>
        /// Render the editor with the accumulated model changes in the wrapper.
        /// </summary>
        /// <param name="useExistingElement">Flag to skip rendering the HTML element to initialize the control on.</param>
        /// <returns>HTML which creates the widget.</returns>
        internal abstract HtmlString RenderInternal(bool useExistingElement = false);
        #endregion
    }
}