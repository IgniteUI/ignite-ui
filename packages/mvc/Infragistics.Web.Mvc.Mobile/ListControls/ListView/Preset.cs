#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc.Mobile
{
    #region Preset
    /// <summary>
    /// Base class for presets in the search tray
    /// </summary>
	public abstract class Preset : MobileModelBase
    {
        #region Constructor
        /// <summary>
		/// creates a new Preset with default values
        /// </summary>
		public Preset()
        {
        }
        #endregion //Constructor

        #region Properties
        /// <summary>
        /// The text dislayed in the preset
        /// </summary>
        public string Text 
        {
            get { return GetString("text"); }
			set { SetString("text", value); }
        }
        #endregion // Properties


	}
    #endregion // Preset
}