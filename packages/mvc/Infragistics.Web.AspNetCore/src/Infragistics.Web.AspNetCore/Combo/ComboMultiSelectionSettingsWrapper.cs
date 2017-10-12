namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="ComboMultiSelectionSettings"/> model.
    /// </summary>

    public class ComboMultiSelectionSettingsWrapper
    {
        private ComboMultiSelectionSettings s = new ComboMultiSelectionSettings();

        #region Setting
        /// <summary>
        /// returns the wrapped ComboMultiSelectionSettings object
        /// </summary>
        public ComboMultiSelectionSettings Setting
        {
            get
            {
                return s;
            }
        }
        #endregion

        #region Properties
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public ComboMultiSelectionSettings Model { get; set; }
        #endregion

        #region Constructor
        /// <summary>
        /// Empty constructor
        /// </summary>
        public ComboMultiSelectionSettingsWrapper()
        {

        }
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
        public ComboMultiSelectionSettingsWrapper(ComboMultiSelectionSettings model)
		{
			this.Model = model;
		}
		#endregion //Constructor

        #region Setters
        /// <summary>
        /// <see cref="ComboMultiSelectionSettings.Enabled"/>
        /// </summary>
        /// <param name="enabled"></param>
        /// <returns></returns>
        public ComboMultiSelectionSettingsWrapper Enabled(bool? enabled)
        {
            this.Model.Enabled = enabled;
            return this;
        }

        /// <summary>
        /// <see cref="ComboMultiSelectionSettings.ShowCheckBoxes"/>
        /// </summary>
        /// <param name="showCheckboxes"></param>
        /// <returns></returns>
        public ComboMultiSelectionSettingsWrapper ShowCheckBoxes(bool? showCheckboxes)
        {
            this.Model.ShowCheckBoxes = showCheckboxes;
            return this;
        }

        /// <summary>
        /// <see cref="ComboMultiSelectionSettings.ItemSeparator"/>
        /// </summary>
        /// <param name="itemSeparator"></param>
        /// <returns></returns>
        public ComboMultiSelectionSettingsWrapper ItemSeparator(string itemSeparator)
        {
            this.Model.ItemSeparator = itemSeparator;
            return this;
        }

        #endregion
    }
}