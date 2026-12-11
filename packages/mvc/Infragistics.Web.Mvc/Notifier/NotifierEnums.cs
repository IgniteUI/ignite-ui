using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    #region enum NotifierState
    /// <summary>
    /// Used to provide currecnt state and notify level restriction.
    /// </summary>
    public enum NotifierState
    {
        /// <summary>
        /// Messages and target CSS have success styles applied for state.
        /// Show all types of messages when used for notify level.
        /// </summary>
        Success,
        /// <summary>
        /// Messages have info applied for state. Target is unaffected.
        /// Show everything from info level messages up when used for notify level.
        /// </summary>
        Info,
        /// <summary>
        /// Messages and target CSS have warning styles applied for state.
        /// Show everything from warning level messages up when used for notify level.
        /// </summary>
        Warning,
        /// <summary>
        /// Messages and target CSS have error styles applied for state.
        /// Show only error messages when used for notify level.
        /// </summary>
        Error
    }
    #endregion enum NotifierState

    #region enum NotifierMode
    /// <summary>
    /// Controls the positioning mode of messages.
    /// Note: Inline element uses a block container as is always placed after the target
    /// </summary>
    public enum NotifierMode
    {
        /// <summary>
        /// Uses popover for info and warning messages and inline for errors and success.
        /// </summary>
        Auto,
        /// <summary>
        /// Displays messages in a configurable popover. 
        /// </summary>
        Popover,
        /// <summary>
        /// Displays messages in a simplified notification text under the target.
        /// </summary>
        Inline
    }
    #endregion enum NotifierMode
}