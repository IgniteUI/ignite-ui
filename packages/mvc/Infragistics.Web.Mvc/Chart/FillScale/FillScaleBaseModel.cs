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
    /// Model containing the options for the FillScale property
    /// </summary>
    [Serializable]
#if MOBILE
    public class FillScaleBaseModel : MobileModelBase
#else
    public class FillScaleBaseModel : ModelBase
#endif
    {
        #region Public Properties

        /// <summary>
        /// creates a new instance of FillScaleBaseModel class
        /// </summary>
        public FillScaleBaseModel()
        {
            this.Type = GetBgTypeString(this.GetType().Name);
        }

        private string GetBgTypeString(string typeName)
        {
            return Camelize(typeName).Replace("BrushScaleModel", "");
        }

        ///<summary>
        ///Gets the brushes collection used by this scale.
        ///</summary>
        public List<string> Brushes
        {
            get
            {
                
                return GetIEnumerable<List<string>>("brushes");
            }
            set
            {
                SetIEnumerable<List<string>>("brushes", value);
            }
        }

        /// <summary>
        /// Gets or sets the scale type.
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
