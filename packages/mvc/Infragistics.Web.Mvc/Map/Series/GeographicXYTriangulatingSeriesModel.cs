using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
using System.Web.Mvc;
#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	public abstract partial class GeographicXYTriangulatingSeriesModel
		: GeographicMapSeriesHostModel
	{
#region Public Properties
        /// <summary>
        /// Gets or sets the type of the triangulated source uri.
        /// </summary>
        public string TriangulationDataSource
        {
            get
            {
                return GetString("triangulationDataSource");
            }
            set
            {
                SetString("triangulationDataSource", value);
            }
        }

        /// <summary>
        /// Gets or sets the type of the triangles source.
        /// </summary>
        public string TrianglesSource
        {
            get
            {
                return GetString("trianglesSource");
            }
            set
            {
                SetString("trianglesSource", value);
            }
        }

        /// <summary>
        /// Gets or sets the type of the items source.
        /// </summary>
        public string ItemsSource
        {
            get
            {
                return GetString("itemsSource");
            }
            set
            {
                SetString("itemsSource", value);
            }
        }

#endregion
	}
}
