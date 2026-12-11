#region usings
using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Linq.Expressions;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc
{
    #region GridFeatureBuilder
    /// <summary>
    /// Builder for <see cref="GridFeature"/> model.
    /// </summary>
    public class GridOptionsFeatureBuilder
    {
        #region Members
        private List<GridFeature> features = new List<GridFeature>();
        #endregion // Members

        #region Features access
        /// <summary>
        /// Configures the Tooltips feature.
        /// </summary>
        /// <returns></returns>
        public GridTooltipsWrapper Tooltips()
        {
            var tooltipsWrapper = new GridTooltipsWrapper();
            features.Add(tooltipsWrapper.Tooltips);
            return tooltipsWrapper;
        }

        /// <summary>
        /// Configures the Resizing feature.
        /// </summary>
        /// <returns></returns>
        public GridResizingWrapper Resizing()
        {
            var resizingWrapper = new GridResizingWrapper();
            features.Add(resizingWrapper.Resizing);
            return resizingWrapper;
        }

        /// <summary>
        /// Configures the Selection/Activation feature
        /// </summary>
        /// <returns></returns>
        public GridSelectionWrapper Selection()
        {
            var selectionWrapper = new GridSelectionWrapper();
            features.Add(selectionWrapper.Selection);
            return selectionWrapper;
        }
        #endregion

        #region Properties
        /// <summary>
        /// Gets the features.
        /// </summary>
        public List<GridFeature> Features
        {
            get
            {
                return this.features;
            }
        }
        #endregion
    }
    #endregion //GridFeatureBuilder
}
