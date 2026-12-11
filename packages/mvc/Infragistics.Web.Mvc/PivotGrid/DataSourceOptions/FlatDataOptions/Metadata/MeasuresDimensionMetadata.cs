using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the measures dimension metadata for FlatDataSource.
    /// </summary>
    public class MeasuresDimensionMetadata : ModelBase
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public MeasuresDimensionMetadata()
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
        /// Gets or sets the measures metadata.
        /// </summary>
        public List<MeasureMetadata> Measures
        {
            get { return GetIEnumerable<List<MeasureMetadata>>("measures"); }
            set { SetIEnumerable<List<MeasureMetadata>>("measures", value); }
        }
        #endregion //Public Properties
    }
}