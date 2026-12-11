using Infragistics.Web.Mvc.Framework;
using Microsoft.AspNetCore.Html;
using Microsoft.AspNetCore.Mvc.Rendering;
using System;
using System.Collections.Generic;
using System.Linq;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="ColorPickerModel"/> model.
    /// </summary>
    public class ColorPickerWrapper
    {
        #region Members
        
        private IHtmlHelper _helper;
        private ColorPickerModel Model;

        #endregion // Members

        #region Constructor

        /// <summary>
        /// Create ColorPickerWrapper.
        /// </summary>
        public ColorPickerWrapper(IHtmlHelper helper)
        {
            this._helper = helper;
            this.Model = new ColorPickerModel();
        }

        #endregion // Constructor

        #region Setters (Chaining)

        /// <summary>
        /// <see cref="ColorPickerModel.ID"/>
        /// </summary>
        /// <param name="id"></param>
        /// <returns><see cref="ColorPickerWrapper"/></returns>
        public ColorPickerWrapper ID(string id)
        {
            this.Model.ID = id;
            return this;
        }

        /// <summary>
        /// <see cref="ColorPickerModel.HtmlAttributes"/>
        /// </summary>
        /// <param name="value"></param>
        /// <returns><see cref="ColorPickerWrapper"/></returns>
        public ColorPickerWrapper HtmlAttributes(IDictionary<string, object> value)
        {
            this.Model.HtmlAttributes = value;
            return this;
        }

        /// <summary>
        /// <see cref="ColorPickerModel.Colors"/>
        /// </summary>
        /// <param name="colors"></param>
        /// <returns><see cref="ColorPickerWrapper"/></returns>
        public ColorPickerWrapper Colors(string[][] colors)
        {
            this.Model.Colors = colors;
            return this;
        }

        /// <summary>
        /// <see cref="ColorPickerModel.StandardColors"/>
        /// </summary>
        /// <param name="standardColors"></param>
        /// <returns><see cref="ColorPickerWrapper"/></returns>
        public ColorPickerWrapper StandardColors(string[] standardColors)
        {
            this.Model.StandardColors = standardColors;
            return this;
        }

        #endregion // Setters (Chaining)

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
        public ColorPickerWrapper ClientEvents(Dictionary<string, string> events)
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
        public ColorPickerWrapper AddClientEvent(string eventName, string jsFunction)
        {
            this.Model.AddClientEvent(eventName, jsFunction);
            return this;
        }

        #endregion // Setters: ClientEvents 

        #region Render

        /// <summary>
        /// Render the ColorPicker widget with the accumulated model changes in the wrapper.
        /// </summary>
        /// <returns>A HTML div and a script tag that adds the color picker widget to the div.</returns>
        public HtmlString Render()
        {
            return (new ColorPickerRenderer(this._helper, this.Model).Render());
        }

        #endregion
    }
}