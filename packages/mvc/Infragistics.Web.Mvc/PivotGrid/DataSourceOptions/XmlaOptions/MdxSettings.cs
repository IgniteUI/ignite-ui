using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the options for XmlaDataSource's MDX settings.
    /// </summary>
    public class MdxSettings : ModelBase
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public MdxSettings()
        {
        }
        #endregion //Constructor

        #region Public Properties
        /// <summary>
        /// Gets or sets a value indicating whether a NON EMPTY clause is present on ROWS axis. Default value is true.
        /// </summary>
        public bool? NonEmptyOnRows
        {
            get { return GetBool("nonEmptyOnRows"); }
            set { SetBool("nonEmptyOnRows", value); }
        }

        /// <summary>
        /// Gets or sets a value indicating whether a NON EMPTY clause is present on COLUMNS axis. Default value is true.
        /// </summary>
        public bool? NonEmptyOnColumns
        {
            get { return GetBool("nonEmptyOnColumns"); }
            set { SetBool("nonEmptyOnColumns", value); }
        }

        /// <summary>
        /// Gets or sets a value indicating whether a members’ set expressions on ROWS axis should be wrapped with AddCalculatedMembers MDX method. Default value is true.
        /// </summary>
        public bool? AddCalculatedMembersOnRows
        {
            get { return GetBool("addCalculatedMembersOnRows"); }
            set { SetBool("addCalculatedMembersOnRows", value); }
        }

        /// <summary>
        /// Gets or sets a value indicating whether a members’ set expressions on COLUMNS axis should be wrapped with AddCalculatedMembers MDX method. Default value is true.
        /// </summary>
        public bool? AddCalculatedMembersOnColumns
        {
            get { return GetBool("addCalculatedMembersOnColumns"); }
            set { SetBool("addCalculatedMembersOnColumns", value); }
        }

        /// <summary>
        /// Gets or sets a list of the names of intrinsic non-context sensitive member properties applied on ROWS axis.
        /// By defult CHILDREN_CARDINALITY and PARENT_UNIQUE_NAME properties are always added to DIMENSION PROPERTIES.
        /// </summary>
        public List<string> DimensionPropertiesOnRows
        {
            get { return GetIEnumerable<List<string>>("dimensionPropertiesOnRows"); }
            set { SetIEnumerable("dimensionPropertiesOnRows", value); }
        }

        /// <summary>
        /// Gets or sets a list of the names of intrinsic non-context sensitive member properties applied on COLUMNS axis.
        /// By defult CHILDREN_CARDINALITY and PARENT_UNIQUE_NAME properties are always added to DIMENSION PROPERTIES.
        /// </summary>
        public List<string> DimensionPropertiesOnColumns
        {
            get { return GetIEnumerable<List<string>>("dimensionPropertiesOnColumns"); }
            set { SetIEnumerable("dimensionPropertiesOnColumns", value); }
        }
        #endregion //Public Properties
    }
}