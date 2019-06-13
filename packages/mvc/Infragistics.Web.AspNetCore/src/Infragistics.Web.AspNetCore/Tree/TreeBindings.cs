using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model for the bindings used for data binding by the igTree
    /// </summary>
    public class TreeBindings : ModelBase
    {
        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="TreeBindings"/> class.
        /// </summary>
        public TreeBindings()
        {

        }

        #endregion

        #region Properties

        /// <summary>
        /// Gets or sets the child binding property.
        /// </summary>
        /// <value>The child binding property.</value>
        public string ChildDataProperty
        {
            get
            {
                return GetString("childDataProperty");
            }
            set
            {
                SetString("childDataProperty", value);
            }
        }

        /// <summary>
        /// Gets or sets the text key in the data source bindings.
        /// </summary>
        /// <value>The text key.</value>
        public string TextKey
        {
            get
            {
                return GetString("textKey");
            }
            set
            {
                SetString("textKey", value);
            }
        }

        /// <summary>
        /// Gets the name of the data source property the value of which would hold the node's expanded state.
        /// The expanded state is represented by a boolean.
        /// </summary>
        /// <value>The expanded key.</value>
        public string ExpandedKey
        {
            get
            {
                return GetString("expandedKey");
            }
            set
            {
                SetString("expandedKey", value);
            }
        }

        /// <summary>
        /// Gets the name of the data source property the value of which would hold the node's check state.
        /// The check state itself is represented by a string enumeration with the checked|partially checked|unchecked states being respectively "on|partial|off".
        /// </summary>
        /// <value>The checked key.</value>
        public string CheckedKey
        {
            get
            {
                return GetString("checkedKey");
            }
            set
            {
                SetString("checkedKey", value);
            }
        }

        /// <summary>
        /// Gets or sets the value key in the data source bindings.
        /// </summary>
        /// <value>The value key.</value>
        public string ValueKey
        {
            get
            {
                return GetString("valueKey");
            }
            set
            {
                SetString("valueKey", value);
            }
        }

        /// <summary>
        /// Gets or sets the image URL key in the data source bindings.
        /// </summary>
        /// <value>The image URL key.</value>
        public string ImageUrlKey
        {
            get
            {
                return GetString("imageUrlKey");
            }
            set
            {
                SetString("imageUrlKey", value);
            }
        }

        /// <summary>
        /// Gets or sets the navigate URL key in the data source bindings.
        /// </summary>
        /// <value>The navigate URL key.</value>
        public string NavigateUrlKey
        {
            get
            {
                return GetString("navigateUrlKey");
            }
            set
            {
                SetString("navigateUrlKey", value);
            }
        }

        /// <summary>
        /// Gets or sets the target key.
        /// </summary>
        /// <value>The target key.</value>
        public string TargetKey
        {
            get
            {
                return GetString("targetKey");
            }
            set
            {
                SetString("targetKey", value);
            }
        }

        /// <summary>
        /// Gets or sets the primary key.
        /// </summary>
        /// <value>The primary key.</value>
        public string PrimaryKey
        {
            get
            {
                return GetString("primaryKey");
            }
            set
            {
                SetString("primaryKey", value);
            }
        }

        /// <summary>
        /// Gets or sets the node content template.
        /// </summary>
        /// <value>
        /// The node content template string.
        /// </value>
        public string NodeContentTemplate
        {
            get
            {
                return GetString("nodeContentTemplate");
            }
            set
            {
                SetString("nodeContentTemplate", value);
            }
        }

        /// <summary>
        /// Gets or sets the child level bindings.
        /// </summary>
        /// <value>The child bindings.</value>
        [HtmlAttributeNotBound]
        public TreeBindings Bindings
        {
            get
            {
                return GetModel<TreeBindings>("bindings");
            }
            set
            {
                SetModel("bindings", value);
            }
        }

        #endregion
    }
}