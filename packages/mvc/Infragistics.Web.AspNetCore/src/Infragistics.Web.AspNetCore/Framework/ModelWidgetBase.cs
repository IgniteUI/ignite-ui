#region using
using System;
using System.Collections.Generic;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	/// <summary>
	/// A base class for all options models, which need to expose ClientEvents raised by a widget.
	/// </summary>

#if MOBILE
	public class MobileModelWidgetBase : MobileModelBase
#else
	public class ModelWidgetBase : ModelBase
#endif
	{
		#region Members
		private Dictionary<string, string> _clientEvents;
		private static char[] _functionContentFlags = new char[] { '.', ' ', ';', ',', '\n', '\r', '(', '{', '[', '-', '=', '+', '\'', '"' };
		private static char[] _functionEndFlags = new char[] { ' ', '(', '\n', '\r' };

	    public ModelWidgetBase()
	    {
	        
	    }

        protected ModelWidgetBase(IHtmlHelper htmlHelper) 
            : base(htmlHelper)
        {
        }
#if MOBILE
		internal virtual Dictionary<string, string> FixedClientEvents { set; get; }
#endif
        #endregion

        #region prop: ClientEvents
        /// <summary>
        /// Set implementations of client events raised by a widget.<br></br>
        /// Event handler assumes 2 parameters: 1st parameter has name "evt" and 2nd parameter has name "ui".
        /// To get information about member variables available for "ui" parameter, please consult documentation of a widget and its events.<br></br>
        /// Examples:<br></br>
        /// 1. Full implementation:<br></br>
        /// new Dictionary&lt;string, string&gt; { { "dropDownOpening", "function(evt,ui){alert('drop:'+ui.owner);}" } }<br></br>
        /// 2. Content of inline function:<br></br>
        /// new Dictionary&lt;string, string&gt; { { "dropDownOpening", "alert('drop:'+ui.owner);" } }<br></br>
        /// 3. Name of global function:<br></br>
        /// new Dictionary&lt;string, string&gt; { { "dropDownOpening", "nameOfGlobalFunction" } }
        /// Note:<br></br>
        /// Instead of explicit key-strings, which represent name of event exposed by a widget, the event-constants defined by a particular control can be used.<br></br>
        /// Example:<br></br>
        /// new Dictionary&lt;string, string&gt; { { ComboClientEvents.DropDownOpening, "nameOfGlobalFunction" } }
        /// </summary>
        [HtmlAttributeNotBound]
        public virtual Dictionary<string, string> ClientEvents
		{
			set
			{
				this._clientEvents = value;
			}
			get
			{
				if (this._clientEvents == null)
					this._clientEvents = new Dictionary<string, string>();
				return this._clientEvents;
			}
		}
		#endregion

		#region AddClientEvent
		/// <summary>
		/// Adds javascript function to process client event of widget.
		/// </summary>
		/// <param name="eventName">Name over available for widget.<br></br>
		/// It is recommended to use string constants available for a specific widget.<br></br>
		/// Examples: ComboClientEvents.DropDownOpened, DialogClientEvents.StateChanged, etc.</param>
		/// <param name="jsFunction">Name of javascript function which processes event, or content of function, or full implementation of function.<br></br>
		/// <see cref="ClientEvents"/>
		/// </param>
		public void AddClientEvent(string eventName, string jsFunction)
		{
			this.ClientEvents.Add(eventName, jsFunction);
		}
		#endregion

		#region JsonFromModelStore
		/// <summary>
		/// Serializes the internal model store into json.
		/// </summary>
		/// <param name="store">The model store.</param>
		/// <returns>The result of the serialization.</returns>
		protected override string JsonFromModelStore(IDictionary<string, object> store)
		{
			this.EnsureClientEvents(store, true);
			return base.JsonFromModelStore(store);
		}
		#endregion

#if MOBILE
		#region HtmlFromModelStore
		/// <summary>
		/// Serializes the internal model store into json.
		/// </summary>
		/// <param name="key">The key to store a non top level in the dictionary</param>
		/// <param name="store">The model store.</param>
		/// <returns>The result of the serialization.</returns>
		protected override IDictionary<string, object> HtmlFromModelStore(string key, IDictionary<string, object> store)
		{
			this.EnsureClientEvents(store, false);
			return base.HtmlFromModelStore(key, store);
		}
		#endregion
#endif

		#region EnsureClientEvents
		/// <summary>
		/// Adds client events to Serializes the internal model store into json.
		/// </summary>
		/// <param name="putInModel">Whether to put the adjusted value into the options object or back into the ClientEvents dictionary.</param>
		/// <param name="store">The model store.</param>
		protected virtual void EnsureClientEvents(IDictionary<string, object> store, bool putInModel)
		{
			Dictionary<string, string> evts = store == null ? null : this._clientEvents;
			if (evts == null || evts.Count == 0)
				return;
#if MOBILE
			this.FixedClientEvents = new Dictionary<string, string>();
#endif
			foreach (KeyValuePair<string, string> pair in evts)
			{
				string key = pair.Key.Trim(), val = this.FixEventValue(pair.Value);
				if (key.Length > 0 && !string.IsNullOrEmpty(val))
				{
					if (putInModel)
						base.SetJSLiteral(key, val);
#if MOBILE
					else
						this.FixedClientEvents[key] = val;
#endif
				}
			}
		}
		#endregion

		#region FixEventValue
		/// <summary>
		/// Build value for event: ensure that function and its content is defined.
		/// </summary>
		/// <param name="val">Value defined in KeyValuePair of ClientEvents Dictionary</param>
		/// <returns>Value in following format "function(..){...}"</returns>
		internal string FixEventValue(string val)
		{
			if (val == null)
				return null;
			val = val.Trim();
			int len = val.Length;
			if (len < 1)
				return val;
			if (len > 11 && val.IndexOf("function") == 0 && val.IndexOfAny(_functionEndFlags) == 8)
				return val;
			if (val.IndexOfAny(_functionContentFlags) < 0)
				val = "try{return " + val + "(evt,ui);}catch(ex){}";
			return "function(evt,ui){" + val + "}";
		}
		#endregion
	}
}