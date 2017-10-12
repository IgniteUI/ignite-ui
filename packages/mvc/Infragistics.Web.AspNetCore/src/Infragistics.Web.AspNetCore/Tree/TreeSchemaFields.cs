using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;


namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model for the fields of the data source schema used by the igTree
    /// </summary>
    public class TreeSchemaFields : ModelBase
    {
        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="TreeSchemaFields"/> class.
        /// </summary>
        public TreeSchemaFields()
        {

        }

        #endregion

        #region Properties

        /// <summary>
        /// Gets or sets the field's name.
        /// </summary>
        /// <value>The name.</value>
        public string Name
        {
            get
            {
                return GetString("name");
            }
            set
            {
                SetString("name", value);
            }
        }

        /// <summary>
        /// Gets or sets the field's Type.
        /// </summary>
        /// <value>The Type.</value>
        public string Type
        {
            get
            {
                return GetString("type");
            }
            set
            {
                SetString("type", value);
            }
        }

        /// <summary>
        /// Gets or sets the field's XPath (used when binding to an XML data source).
        /// e.g. @attribute; path/to/requested_element
        /// </summary>
        /// <value>The X path.</value>
        public string XPath
        {
            get
            {
                return GetString("xpath");
            }
            set
            {
                SetString("xpath", value);
            }
        }

        #endregion
    }
}