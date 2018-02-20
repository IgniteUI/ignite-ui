using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
	/// 
	/// </summary>
    public class TimePickerItemsDeltaWrapper
    {
        #region Properties
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public TimePickerItemsDelta Model { get; set; }
        #endregion

        #region Constructor

        /// <summary>
        /// TimePickerItemsDeltaWrapper constructor.
        /// </summary>
        /// <param name="model">The model</param>
        public TimePickerItemsDeltaWrapper(TimePickerItemsDelta model)
        {
            this.Model = model;
        }

        #endregion

        #region Setters (Chaining)
        /// <summary>
        /// <see cref="TimePickerItemsDelta.Hours"/>
        /// </summary>
        /// <param name="hours"></param>
        /// <returns></returns>
        public TimePickerItemsDeltaWrapper Hours(int? hours)
        {
            this.Model.Hours = hours;
            return this;
        }

        /// <summary>
        /// <see cref="TimePickerItemsDelta.Minutes"/>
        /// </summary>
        /// <param name="minutes"></param>
        /// <returns></returns>
        public TimePickerItemsDeltaWrapper Minutes(int? minutes)
        {
            this.Model.Minutes = minutes;
            return this;
        }
        #endregion //Setters (Chaining)
    }
}