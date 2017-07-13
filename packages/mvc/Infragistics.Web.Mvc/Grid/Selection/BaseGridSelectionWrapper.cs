using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// wrapper around the grid Selection object
	/// </summary>
	public abstract class BaseGridSelectionWrapper<T, TOut>
		where T : GridSelection, new()
		where TOut : BaseGridSelectionWrapper<T, TOut>
	{

		#region Members
		internal T s = new T();
		#endregion //Members

		#region Chained Methods
		/// <summary>
		/// <see cref="GridSelection.MultipleSelection"/>
		/// </summary>
		/// <param name="multipleSelection"></param>
		/// <returns></returns>
		public TOut MultipleSelection(bool multipleSelection)
		{
			s.MultipleSelection = multipleSelection;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridSelection.MouseDragSelect"/>
		/// </summary>
		/// <param name="mouseDragSelect"></param>
		/// <returns></returns>
		public TOut MouseDragSelect(bool mouseDragSelect)
		{
			s.MouseDragSelect = mouseDragSelect;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridSelection.Activation"/>
		/// </summary>
		/// <param name="activation"></param>
		/// <returns></returns>
		public TOut Activation(bool activation)
		{
			s.Activation = activation;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridSelection.WrapAround"/>
		/// </summary>
		/// <param name="wrapAround"></param>
		/// <returns></returns>
		public TOut WrapAround(bool wrapAround)
		{
			s.WrapAround = wrapAround;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridSelection.Mode"/>
		/// </summary>
		/// <param name="mode"></param>
		/// <returns></returns>
		public TOut Mode(SelectionMode mode)
		{
			s.Mode = mode;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridSelection.MultipleCellSelectOnClick"/>
		/// </summary>
		/// <param name="multipleCellSelectOnClick"></param>
		/// <returns></returns>
		public TOut MultipleCellSelectOnClick(bool multipleCellSelectOnClick)
		{
			s.MultipleCellSelectOnClick = multipleCellSelectOnClick;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridSelection.TouchDragSelect"/>
		/// </summary>
		/// <param name="touchDragSelect"></param>
		/// <returns></returns>
		public TOut TouchDragSelect(bool touchDragSelect)
		{
			s.TouchDragSelect = touchDragSelect;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridSelection.SkipChildren"/>
		/// </summary>
		/// <param name="skipChildren"></param>
		/// <returns></returns>
		public TOut SkipChildren(bool skipChildren)
		{
			s.SkipChildren = skipChildren;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridSelection.AllowMultipleRangeSelection"/>
		/// </summary>
		/// <param name="allowMultipleRangeSelection"></param>
		/// <returns></returns>
		public TOut AllowMultipleRangeSelection(bool allowMultipleRangeSelection)
		{
			s.AllowMultipleRangeSelection = allowMultipleRangeSelection;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="GridSelection.Persist"/>
		/// </summary>
		/// <param name="persist"></param>
		/// <returns></returns>
		public TOut Persist(bool persist)
		{
			s.Persist = persist;
			return this as TOut;
		}

		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.ModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="clientEvents"></param>
		/// <returns></returns>
		public TOut ClientEvents(Dictionary<string, string> clientEvents)
		{
			s.ClientEvents = clientEvents;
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
			s.AddClientEvent(eventName, eventHandler);
			return this as TOut;
		}

		// Selection cannot be inheritable, it's always turned either on or off for all children 
		/*
		/// <summary>
		/// 
		/// </summary>
		/// <param name="inherit"></param>
		/// <returns></returns>
		public TOut Inherit(bool? inherit)
		{
			s.Inherit = inherit;
			return this as TOut;
		}
		*/
		#endregion

		#region Reference to GridSelection
		/// <summary>
		/// <see cref="GridSelection"/>
		/// </summary>
		public T Selection
		{
			get
			{
				return this.s;
			}
		}
		#endregion // Reference to GridSelection
	}
}