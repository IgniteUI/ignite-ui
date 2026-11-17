namespace Infragistics.Web.Mvc
{
    #region HeaderTemplateWrapper
    /// <summary>
    /// Wrapper around the header template object
    /// </summary>
    public class HeaderTemplateWrapper
    {
        #region Members
        private HeaderTemplate headerTemplate = new HeaderTemplate();
        #endregion 
        //Members
        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.HeaderTemplate.Title"/>
        /// </summary>
        /// <param name="title"></param>
        /// <returns></returns>
        public HeaderTemplateWrapper Title(string title)
        {
            this.headerTemplate.Title = title;
            return this;
        }
        /// <summary>
        /// <see cref="Infragistics.Web.Mvc.HeaderTemplate.CloseButton"/>
        /// </summary>
        /// <param name="closeButton"></param>
        /// <returns></returns>
        public HeaderTemplateWrapper CloseButton(bool closeButton)
        {
            this.headerTemplate.CloseButton = closeButton;
            return this;
        }
        #endregion 
        //Chained Methods
        #region Reference to HeaderTemplate
        /// <summary>
        /// <see cref="ResponsiveSetting"/>
        /// </summary>
        public HeaderTemplate HeaderTemplate
        {
            get
            {
                return this.headerTemplate;
            }
        }
    }
    #endregion // Reference to HeaderTemplateWrapper
}