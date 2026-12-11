using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// 
	/// </summary>
	public class EditorSpinDeltaWrapper
	{
		#region Properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public EditorSpinDelta Model { get; set; }
		#endregion

		#region Constructor

		/// <summary>
		/// DatePickerOptionsWrapper constructor.
		/// </summary>
		/// <param name="model">The model</param>
		public EditorSpinDeltaWrapper(EditorSpinDelta model)
		{
			this.Model = model;
		}

		#endregion

		#region Setters (Chaining)
		/// <summary>
		/// <see cref="EditorSpinDelta.Year"/>
		/// </summary>
		/// <param name="year"></param>
		/// <returns></returns>
		public EditorSpinDeltaWrapper Year(int? year)
		{
			this.Model.Year = year;
			return this;
		}

		/// <summary>
		/// <see cref="EditorSpinDelta.Month"/>
		/// </summary>
		/// <param name="month"></param>
		/// <returns></returns>
		public EditorSpinDeltaWrapper Month(int? month)
		{
			this.Model.Month = month;
			return this;
		}

		/// <summary>
		/// <see cref="EditorSpinDelta.Day"/>
		/// </summary>
		/// <param name="day"></param>
		/// <returns></returns>
		public EditorSpinDeltaWrapper Day(int? day)
		{
			this.Model.Day = day;
			return this;
		}

		/// <summary>
		/// <see cref="EditorSpinDelta.Hours"/>
		/// </summary>
		/// <param name="hours"></param>
		/// <returns></returns>
		public EditorSpinDeltaWrapper Hours(int? hours)
		{
			this.Model.Hours = hours;
			return this;
		}

		/// <summary>
		/// <see cref="EditorSpinDelta.Minutes"/>
		/// </summary>
		/// <param name="minutes"></param>
		/// <returns></returns>
		public EditorSpinDeltaWrapper Minutes(int? minutes)
		{
			this.Model.Minutes = minutes;
			return this;
		}

		/// <summary>
		/// <see cref="EditorSpinDelta.Seconds"/>
		/// </summary>
		/// <param name="seconds"></param>
		/// <returns></returns>
		public EditorSpinDeltaWrapper Seconds(int? seconds)
		{
			this.Model.Seconds = seconds;
			return this;
		}

		/// <summary>
		/// <see cref="EditorSpinDelta.Milliseconds"/>
		/// </summary>
		/// <param name="milliseconds"></param>
		/// <returns></returns>
		public EditorSpinDeltaWrapper Milliseconds(int? milliseconds)
		{
			this.Model.Milliseconds = milliseconds;
			return this;
		}
		#endregion //Setters (Chaining)
	}
}