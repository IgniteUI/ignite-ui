#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region TreeGridRowSelectors
    /// <summary>
    /// Describes the tree grid row selectors feature
    /// </summary>
    public class TreeGridRowSelectors : GridRowSelectors
    {
        #region Constructor
        /// <summary>
        /// initialization with default values for TreeGridRowSelectors
        /// </summary>
        public TreeGridRowSelectors()
        {
        }
        #endregion //Constructor

        #region Public Properties
        /// <summary>
        /// When rowSelectorNumberingMode is sequential, numbering format will be the index of the visible records. When rowSelectorNumberingMode is hierarchical, numbering format will be concatenatenation of the parent and children indexes.
        /// </summary>
        public TreeGridRowSelectorNumberingMode? RowSelectorNumberingMode
        {
            get { return (TreeGridRowSelectorNumberingMode?)Enum.Parse(typeof(TreeGridRowSelectorNumberingMode), this.GetString("rowSelectorNumberingMode"), true); }
            set
            {
                string val = value.ToString();
                this.SetString("rowSelectorNumberingMode", value == null ? null : Char.ToLower(val[0]) + val.Substring(1));
            }
        }

        /// <summary>
        /// When checkBoxMode is biState checkboxes will have two states and will be coupled with selection. When checkBoxMode is triState, checkboxes will have tree states and will be independent from selection.
        /// </summary>
        public TreeGridCheckBoxMode? CheckBoxMode
        {
            get { return (TreeGridCheckBoxMode?)Enum.Parse(typeof(TreeGridCheckBoxMode), this.GetString("checkBoxMode"), true); }
            set
            {
                string val = value.ToString();
                this.SetString("checkBoxMode", value == null ? null : Char.ToLower(val[0]) + val.Substring(1));
            }
        }
        #endregion //Public Properties
    }
    #endregion //TreeGridRowSelectors
}