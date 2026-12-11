using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Tile Manager Splitter Options model
    /// </summary>
    public class TileManagerSplitterOptions : ModelBase
    {
        #region Constructors

        /// <summary>
        /// Default constructor
        /// </summary>
        public TileManagerSplitterOptions() { }

        /// <summary>
        /// TileManagerSplitterOptions constructor
        /// </summary>
        /// <param name="enabled">Should the splitter be enabled. </param>
        /// <param name="collapsible">Can the splitter be collapsed. </param>
        /// <param name="collapsed">Should the splitter be initially collapsed. </param>
        public TileManagerSplitterOptions(bool? enabled, bool? collapsible = false, bool? collapsed = false)
        {
            this.Enabled = enabled;
            this.Collapsible = collapsible;
            this.Collapsed = collapsed;
        }

        #endregion

        #region Properties

        /// <summary>
        /// Gets or sets whether the splitter should be enabled.
        /// </summary>
        public bool? Enabled
        {
            get
            {
                return this.GetBool("enabled");
            }
            set
            {
                this.SetBool("enabled", value);
            }
        }

        /// <summary>
        /// Gets or sets whether the splitter can be collapsed.
        /// </summary>
        public bool? Collapsible
        {
            get
            {
                return this.GetBool("collapsible");
            }
            set
            {
                this.SetBool("collapsible", value);
            }
        }

        /// <summary>
        /// Gets or sets option whether the splitter should be initially collapsed.
        /// </summary>
        public bool? Collapsed
        {
            get
            {
                return this.GetBool("collapsed");
            }
            set
            {
                this.SetBool("collapsed", value);
            }
        }

        /// <summary>
        /// Gets or sets splitter events.
        /// </summary>
        public TileManagerSplitterOptionsEvents Events
        {
            get
            {
                return this.GetModel<TileManagerSplitterOptionsEvents>("events");
            }
            set
            {
                this.SetModel<TileManagerSplitterOptionsEvents>("events", value);

            }
        }

        #endregion
    }
}