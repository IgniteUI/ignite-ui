using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;


namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model for the data source schema used by the igTree
    /// </summary>
    public class TreeSchema : ModelBase
    {
        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="TreeSchema"/> class.
        /// </summary>
        public TreeSchema()
        {

        }

        #endregion

        #region Properties

        /// <summary>
        /// Gets or sets the schema fields.
        /// </summary>
        /// <value>The fields.</value>
        public List<TreeSchemaFields> Fields
        {
            get
            {
                return GetIEnumerable<List<TreeSchemaFields>>("fields");
            }
            set
            {
                SetIEnumerable("fields", value);
            }
        }

        /// <summary>
        /// Gets or sets the search field in the data source schema.
        /// </summary>
        /// <value>The search field.</value>
        public string SearchField
        {
            get
            {
                return GetString("searchField");
            }
            set
            {
                SetString("searchField", value);
            }
        }

        /// <summary>
        /// Gets or sets the text key in the data source schema.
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
        /// Gets or sets the value key in the data source schema.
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
        /// Gets or sets the image URL key in the data source schema.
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
        /// Gets or sets the navigate URL key in the data source schema.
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
        /// Gets or sets the child data property in the data source schema.
        /// </summary>
        /// <value>The child data property.</value>
        [HtmlAttributeName("ig-child-data-property")]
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

        #endregion
    }
}