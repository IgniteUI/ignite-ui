using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing a measure metadata for FlatDataSource.
    /// </summary>
    public class MeasureMetadata : ModelBase
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public MeasureMetadata()
        {
        }
        #endregion //Constructor

        #region Public Properties

        /// <summary>
        /// Gets or sets the name.
        /// </summary>
        public string Name
        {
            get { return GetString("name"); }
            set { SetString("name", value); }
        }

        /// <summary>
        /// Gets or sets the caption.
        /// </summary>
        public string Caption
        {
            get { return GetString("caption"); }
            set { SetString("caption", value); }
        }

        /// <summary>
        /// Gets or sets the aggregator function.
        /// </summary>
        public string Aggregator
        {
            get { return GetJSLiteral("aggregator"); }
            set { SetJSLiteral("aggregator", value); }
        }

        /// <summary>
        /// Gets or sets the display folder.
        /// </summary>
        public string DisplayFolder
        {
            get { return GetString("displayFolder"); }
            set { SetString("displayFolder", value); }
        }

        #endregion //Public Properties
    }
}