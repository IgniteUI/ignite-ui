namespace IgniteUiScaffolder.ViewModels
{
    using System.Collections.ObjectModel;
    using Models;

    /// <summary>
    /// Ignite UI Controls ViewModel
    /// </summary>
    public class IgniteUiControlsViewModel : BaseViewModel
    {
        private ObservableCollection<IgniteUiControlModel> igniteUiControls;

        private IgniteUiControlModel selectedControl;

        /// <summary>
        /// The current selected control
        /// </summary>
        public IgniteUiControlModel SelectedControl
        {
            get
            {
                return this.selectedControl;
            }
            set
            {
                this.selectedControl = value;
                this.OnPropertyChanged();
            }
        }

        /// <summary>
        /// Ignite UI contorol collection set
        /// </summary>
        public ObservableCollection<IgniteUiControlModel> IgniteUiControls
        {
            get
            {
                if (this.igniteUiControls == null)
                {
                    this.igniteUiControls = new ObservableCollection<IgniteUiControlModel>
                    {
                        new IgniteUiControlModel("Charts", true),
                        new IgniteUiControlModel("Bar Series"),
                        new IgniteUiControlModel("Line Series"),
                        new IgniteUiControlModel("Pie Series"),
                        new IgniteUiControlModel("Grids", true),
                        new IgniteUiControlModel("DataGrid"),
                        new IgniteUiControlModel("Hierarchical Grid"),
                        new IgniteUiControlModel("Tree grid"),
                        new IgniteUiControlModel("Other", true),
                        new IgniteUiControlModel("Splitter"),
                        new IgniteUiControlModel("Tree")
                    };
                }

                return this.igniteUiControls;
            }

            set
            {
                this.igniteUiControls = value;
            }
        }
    }
}