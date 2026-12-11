using System;
using System.Collections.Generic;
using System.Linq;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// wrapper around the Legend class. Allows for the same methods to be defined as the property names
    /// </summary>
#if DNX4
    [Serializable]
#endif
    public partial class Legend<T>:
        LegendBase<T, LegendModel, Legend<T>>
        where T : class
    {

        private LegendModel _model = new LegendModel();


        /// <summary>
        /// Sets the legend model <see cref="LegendModel.Width"/>.
        /// </summary>
        /// <param name="width">The width.</param>
        /// <returns>self</returns>
        public Legend<T> Width(string width)
        {
            this.Model.Width = width;
            return this;
        }

        /// <summary>
        /// Sets the legend model <see cref="LegendModel.Height"/>.
        /// </summary>
        /// <param name="height">The height.</param>
        /// <returns>self</returns>
        public Legend<T> Height(string height)
        {
            this.Model.Height = height;
            return this;
        }

        /// <summary>
        /// IDs the specified element ID.
        /// </summary>
        /// <param name="elementID">The element ID.</param>
        /// <returns>self</returns>
        public Legend<T> ID(string elementID)
        {
            this.Model.ID = elementID;
            return this;
        }

        /// <summary>
        /// Set HtmlAttributes to the HTML div element
        /// </summary>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public Legend<T> HtmlAttributes(IDictionary<string, object> htmlAttributes)
        {
            this.Model.HtmlAttributes = htmlAttributes;
            return this;
        }

        /// <summary>
        /// Sets the legend model <see cref="LegendModel.LegendType"/>.
        /// </summary>
        /// <param name="type">The legend type.</param>
        /// <returns>self</returns>
        public Legend<T> LegendType(LegendType? type)
        {
            this.Model.LegendType = type;
            return this;
        }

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
		public Legend<T> ClientEvents(Dictionary<string, string> events)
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
		public Legend<T> AddClientEvent(string eventName, string jsFunction)
		{
			this.Model.AddClientEvent(eventName, jsFunction);
			return this;
		}
#endregion

#if MOBILE
		/// <summary>
		/// Sets the map model <see cref="Legend.Theme"/>.
		/// </summary>
		/// <param name="theme">Theme to apply.</param>
		/// <returns>self</returns>
		public Legend<T> Theme(string theme)
		{
			this.Model.Theme = theme;
			return this;
		}
#endif
    }
}