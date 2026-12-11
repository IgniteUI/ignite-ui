namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Allows usage of Lambda expressions in order to build the 
    /// GroupOptionsModel collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class GroupOptionsBuilder<T> : GroupOptionsModel where T : class
    { 
        #region Options
        
        /// <summary>
        /// Group Options
        /// </summary>
        public GroupOptionsModel GroupOptions
        {
            get
            {
                return this;
            }
        }

        #endregion Options

        #region Chained Methods
        
        /// <summary>
        /// <see cref="GroupOptionsModel.Expanded"/> 
        /// </summary>
        /// <param name="expanded"></param>
        /// <returns></returns>
        public new GroupOptionsBuilder<T> Expanded(bool expanded)
        {
            base.Expanded = expanded;
            return this;
        }

        /// <summary>
        /// <see cref="GroupOptionsModel.AllowGroupCollapsing"/> 
        /// </summary>
        /// <param name="allowGroupCollapsing"></param>
        /// <returns></returns>
        public new GroupOptionsBuilder<T> AllowGroupCollapsing(bool allowGroupCollapsing)
        {
            base.AllowGroupCollapsing = allowGroupCollapsing;
            return this;
        }

        /// <summary>
        /// <see cref="GroupOptionsModel.Hidden"/> 
        /// </summary>
        /// <param name="hidden"></param>
        /// <returns></returns>
        public new GroupOptionsBuilder<T> Hidden(CollapsibleGroupHidden hidden)
        {
            base.Hidden = hidden;
            return this;
        }

        #endregion Chained Methods
    }
}