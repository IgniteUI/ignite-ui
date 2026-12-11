namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrap the SummaryGroupModel, so that methods with the same names as props can be exposed
    /// and we can configure the MVC igGrid via Lambda expressions in the View
    /// </summary>
    public class GroupOptionsWrapper
    {
        #region Members

        private GroupOptionsModel groupOptionsModel = new GroupOptionsModel();

        #endregion Members
        
        #region Properties
        
        /// <summary>
        /// Group options model
        /// </summary>
        public GroupOptionsModel GroupOptions
        {
            get
            {
                return this.groupOptionsModel;
            }
        }

        #endregion Properties
    }
}