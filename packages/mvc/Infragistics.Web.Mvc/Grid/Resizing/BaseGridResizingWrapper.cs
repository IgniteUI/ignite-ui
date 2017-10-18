using Infragistics.Web.Mvc.Framework;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// wrapper around the grid Resizing object
	/// </summary>
    public abstract class BaseGridResizingWrapper<T, TOut> : LocalizationFeatureWrapper<T, TOut>
		where T : GridResizing, new()
		where TOut : BaseGridResizingWrapper<T, TOut>
	{
		#region Chained Methods
		/// <summary>
		/// resizing column settings 
		/// </summary>
		/// <param name="builder"></param>
		/// <returns></returns>
		public TOut ColumnSettings(Action<ColumnResizingSettingBuilder> builder)
		{
			var b = new ColumnResizingSettingBuilder();
			builder(b);
			this.f.ColumnSettings = b.Settings;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridResizing.AllowDoubleClickToResize"/>
		/// </summary>
		/// <param name="allow"></param>
		/// <returns></returns>
		public TOut AllowDoubleClickToResize(bool? allow)
		{
			this.f.AllowDoubleClickToResize = allow;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridResizing.DeferredResizing"/>
		/// </summary>
		/// <param name="deferredResizing"></param>
		/// <returns></returns>
		public TOut DeferredResizing(bool? deferredResizing)
		{
            this.f.DeferredResizing = deferredResizing;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridResizing.HandleTreshold"/>
		/// </summary>
		/// <param name="handleTreshold"></param>
		/// <returns></returns>
		public TOut HandleTreshold(int? handleTreshold)
		{
            this.f.HandleTreshold = handleTreshold;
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
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="clientEvents">The client events.</param>
		/// <returns></returns>
		public TOut ClientEvents(Dictionary<string, string> clientEvents)
		{
            this.f.ClientEvents = clientEvents;
			return this as TOut;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.AddClientEvent"/>
		/// </summary>
		/// <param name="eventName">Name of the event.</param>
		/// <param name="eventHandler">The event handler.</param>
		/// <returns></returns>
		public TOut AddClientEvent(string eventName, string eventHandler)
		{
            this.f.AddClientEvent(eventName, eventHandler);
			return this as TOut;
		}
		#endregion // Chained Methods

		#region Reference to GridResizing
		/// <summary>
		/// <see cref="GridResizing"/>
		/// </summary>
		public T Resizing
		{
			get
			{
				return this.f;
			}
		}
		#endregion // Reference to GridResizing

	}
}