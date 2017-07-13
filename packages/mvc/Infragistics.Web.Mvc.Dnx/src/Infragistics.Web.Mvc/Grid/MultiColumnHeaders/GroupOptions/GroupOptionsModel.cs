namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Group options model
    /// </summary>
    public class GroupOptionsModel : ModelBase
    {
        #region Constructor

        /// <summary>
        /// Creates a group options model with default 
        /// </summary>
        public GroupOptionsModel()
        {
            this.Expanded = true;
        }

        #endregion Constructor

        #region Properties

        /// <summary>
        /// Sets whether the group is expanded or collapsed.
        /// </summary>
        public bool? Expanded
        {
            get { return GetBool("expanded"); }
            set { SetBool("expanded", value); }
        }

        /// <summary>
        /// Sets whether expansion indicators are visible in the group header.
        /// </summary>
        public bool? AllowGroupCollapsing
        {
            get { return GetBool("allowGroupCollapsing"); }
            set { SetBool("allowGroupCollapsing", value); }
        }

        /// <summary>
        /// Sets on what condition should the group be hidden.
        /// </summary>
        public CollapsibleGroupHidden? Hidden
        {
            get { return GetStringEnum<CollapsibleGroupHidden>("hidden"); }
            set { SetStringEnum<CollapsibleGroupHidden>("hidden", value); }
        }

        #endregion Properties
    }
}