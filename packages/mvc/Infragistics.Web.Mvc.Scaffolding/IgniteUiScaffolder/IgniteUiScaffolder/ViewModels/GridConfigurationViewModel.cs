namespace IgniteUiScaffolder.ViewModels
{
    using Models.Grid;
    
    /// <summary>
    /// Logic fo Grid configuration view
    /// </summary>
    public class GridConfigurationViewModel : BaseViewModel
    {
        /// <summary>
        /// Default constructor
        /// </summary>
        public GridConfigurationViewModel()
        {
            this.GridModel = new GridModel();
        }

        private GridModel gridModel;

        /// <summary>
        /// The grid model
        /// </summary>
        public GridModel GridModel
        {
            get
            {
                return this.gridModel;
            }

            set
            {
                this.gridModel = value;
                this.OnPropertyChanged();
            }
        }
    }
}
