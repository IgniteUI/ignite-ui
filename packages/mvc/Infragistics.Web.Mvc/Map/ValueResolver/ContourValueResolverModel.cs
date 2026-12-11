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
    /// <summary>
    /// Model containing the options for the ValueResolver property
    /// </summary>
    [Serializable]
#if MOBILE
    public class ContourValueResolverModel : MobileModelBase
#else
    public class ContourValueResolverModel : ModelBase
#endif
    {
        #region Public Properties

        /// <summary>
        /// creates a new instance of ContourValueResolverModel class
        /// </summary>
        public ContourValueResolverModel()
        {
            this.Type = GetBgTypeString(this.GetType().Name);
        }

        private string GetBgTypeString(string typeName)
        {
            return Camelize(typeName).Replace("ContourValueResolverModel", "");
        }

        /// <summary>
        /// Gets or sets the value resolver type.
        /// </summary>
        protected string Type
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

        #endregion
    }
}
