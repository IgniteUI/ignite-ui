using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Builder for <see cref="SplitterPanelSettings"/> model.
    /// </summary>
    public class SplitterPanelSettingsBuilder
    {
        #region Public properties
        /// <summary>
        /// A reference to the model for this builder.
        /// </summary>
        public List<SplitterPanelSettings> Model { get; set; }
        #endregion

        #region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
        public SplitterPanelSettingsBuilder(List<SplitterPanelSettings> model)
		{
			this.Model = model;
		}
		#endregion //Constructor

        #region Setters (Chaining)
        /// <summary>
        /// Adds a new <see cref="SplitterPanelSettings"/> to the model collection.
        /// </summary>
        /// <returns></returns>
        public SplitterPanelSettingsWrapper AddPanel()
        {
            SplitterPanelSettings item = new SplitterPanelSettings();
            this.Model.Add(item);
            return new SplitterPanelSettingsWrapper(item);
        }
        #endregion //Setters (Chaining)
    }
}