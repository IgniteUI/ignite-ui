using System;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Inheritable features (for example selection is not inheritable, it's always on for all child grids)
    /// </summary>
    public abstract class GridInheritableFeature : GridFeature
    {
        #region Feature inheritance
        /// <summary>
        /// if this property is set to true in a feature
        /// it means that it will be inherited in child layouts, if any
        /// </summary>
        public virtual bool? Inherit
        {
            get
            {
                return GetBool("inherit");
            }
            set
            {
                SetBool("inherit", value);
            }
        }
        #endregion
    }
}