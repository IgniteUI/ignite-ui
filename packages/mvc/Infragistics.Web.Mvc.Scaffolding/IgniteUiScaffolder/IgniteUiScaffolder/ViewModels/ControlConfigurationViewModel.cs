namespace IgniteUiScaffolder.ViewModels
{
    using System.Collections.Generic;
    using System.Collections.ObjectModel;
    using System.Globalization;
    using System.Linq;

    using Models;
    
    /// <summary>
    /// Control selection view logic
    /// </summary>
    public class ControlConfigurationViewModel : BaseViewModel
    {
        /// <summary>
        /// Constructor
        /// </summary>
        public ControlConfigurationViewModel()
        {
            var igGrid = new ControlModel
            {
                Name = "igGrid"
            };

            this.Groups = new ObservableCollection<GroupControls>
            {
                new GroupControls
                {
                    Name = CultureInfo.CurrentUICulture.Equals(new CultureInfo("ja-JP")) ? "グリッド" : "Grids",
                    Controls = new List<ControlModel>
                    {
                        igGrid
                    }
                }
            };

            this.SelectedControl = new object[] { igGrid };
        }

        private object[] selectedControl;

        /// <summary>
        /// The selected IgniteUI control.
        /// This is array of object, because the xamDataTree accepts only array of objects
        /// </summary>
        public object[] SelectedControl
        {
            get
            {
                return this.selectedControl;
            }

            set
            {
                this.selectedControl = value;
                this.SetControlViewModel();
                this.OnPropertyChanged();
            }
        }

        private void SetControlViewModel()
        {
            var selectedControl = this.SelectedControl.FirstOrDefault() as ControlModel;

            if (selectedControl == null)
            {
                return;
            }

            //TODO remove hardcore for future
            this.SelectedControlViewModel = new GridConfigurationViewModel();
        }

        private object selectedControlViewModel;

        /// <summary>
        /// Current selected control
        /// </summary>
        public object SelectedControlViewModel
        {
            get
            {
                return this.selectedControlViewModel;
            }

            set
            {
                this.selectedControlViewModel = value;
                this.OnPropertyChanged();
            }
        }

        private ObservableCollection<GroupControls> groups;

        /// <summary>
        /// Control groups
        /// </summary>
        public ObservableCollection<GroupControls> Groups
        {
            get
            {
                return this.groups;
            }

            set
            {
                this.groups = value;
                this.OnPropertyChanged();
            }
        }
    }
}