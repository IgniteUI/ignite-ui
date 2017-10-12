using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Html;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="SplitterModel" /> model
    /// </summary>
    public class SplitterWrapper
    {
        #region Members

        IHtmlHelper _helper;

        #endregion

        #region Properties

        /// <summary>
        /// Gets or sets the igSplitter model.
        /// </summary>
        /// <value>The igSplitter model.</value>
        public SplitterModel Model { get; set; }

        #endregion

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="SplitterWrapper"/> class.
        /// </summary>
        /// <param name="helper">The helper.</param>
        public SplitterWrapper(IHtmlHelper helper)
        {
            this._helper = helper;
            this.Model = new SplitterModel();
        }

        #endregion

        #region Setters (for Chaining)

        /// <summary>
        /// Sets the splitter model <see cref="SplitterModel.ID"/>.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <returns>self</returns>
        public SplitterWrapper ID(string id)
        {
            this.Model.ID = id;
            return this;
        }

        /// <summary>
        /// Sets the splitter model <see cref="SplitterModel.HtmlAttributes"/>.
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes dictionary.</param>
        /// <returns>self</returns>
        public SplitterWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
        {
            this.Model.HtmlAttributes = htmlAttributes;
            return this;
        }

        /// <summary>
        /// Sets the splitter model <see cref="SplitterModel.Width"/>.
        /// </summary>
        /// <param name="width">The width.</param>
        /// <returns>self</returns>
        public SplitterWrapper Width(string width)
        {
            this.Model.Width = width;
            return this;
        }

        /// <summary>
        /// Sets the splitter model <see cref="SplitterModel.Height"/>.
        /// </summary>
        /// <param name="height">The height.</param>
        /// <returns>self</returns>
        public SplitterWrapper Height(string height)
        {
            this.Model.Height = height;
            return this;
        }

        /// <summary>
        /// Sets the splitter model <see cref="SplitterModel.Orientation"/>.
        /// </summary>
        /// <param name="orientation">The orientation.</param>
        /// <returns>self</returns>
        public SplitterWrapper Orientation(SplitterOrientation? orientation)
        {
            this.Model.Orientation = orientation;
            return this;
        }

        /// <summary>
        /// <see cref="SplitterModel.SplitterPanelSettings"/>
        /// </summary>
        /// <param name="builderAction"></param>
        /// <returns></returns>
        public SplitterWrapper SplitterPanelSettings(Action<SplitterPanelSettingsBuilder> builderAction)
        {
            this.Model.SplitterPanelSettings.Clear();
            SplitterPanelSettingsBuilder builder = new SplitterPanelSettingsBuilder(this.Model.SplitterPanelSettings);
            builderAction(builder);
            return this;
        }

        #endregion

        #region Public Methods

        /// <summary>
        /// Render the splitter widget with the accumulated model changes in the wrapper.
        /// </summary>
        /// <returns>Html String</returns>
        public HtmlString Render()
        {
            return new HtmlString(new SplitterRenderer(this._helper, this.Model).Render());
        }

        #endregion

        #region Setters: ClientEvents
        /// <summary>
        /// <see cref="ModelWidgetBase.ClientEvents"/>
        /// </summary>
        /// <param name="events"></param>
        /// <returns></returns>
        public SplitterWrapper ClientEvents(Dictionary<string, string> events)
        {
            this.Model.ClientEvents = events;
            return this;
        }

        /// <summary>
        /// <see cref="ModelWidgetBase.AddClientEvent"/>
        /// </summary>
        /// <param name="eventName"></param>
        /// <param name="jsFunction"></param>
        /// <returns></returns>
        public SplitterWrapper AddClientEvent(string eventName, string jsFunction)
        {
            this.Model.AddClientEvent(eventName, jsFunction);
            return this;
        }

        #endregion
    }
}