namespace IgniteUiScaffolder.ViewModels
{
    using System.Windows.Input;

    using Commands;
    using Microsoft.AspNet.Scaffolding;

    /// <summary>
    /// View model for code types so that it can be displayed on the UI.
    /// </summary>
    public class ScaffoldItemConfigurationViewModel : BaseViewModel
    {
        /// <summary>
        /// Initializes a new instance of the IgniteUiScaffolderViewModel class
        /// </summary>
        /// <param name="context">The code generation context</param>
        public ScaffoldItemConfigurationViewModel(CodeGenerationContext context)
        {
            this.Context = context;

            this.CurrentStep = 0;
        }

        #region Commands
        private ICommand changeNextIndexCommand;

        /// <summary>
        /// Command for changing to next configuration step
        /// </summary>
        public ICommand ChangeNextIndexCommand
        {
            get
            {
                if (this.changeNextIndexCommand == null)
                {
                    this.changeNextIndexCommand = new RelayCommand(this.HandleChangeNextIndexCommand);
                }

                return this.changeNextIndexCommand;
            }
        }

        private void HandleChangeNextIndexCommand(object obj)
        {
            if (this.CurrentStep < 1)
            {
                this.CurrentStep++;
            }
        }

        private ICommand changePrevIndexCommand;

        /// <summary>
        /// Command for changing to previous configuration step
        /// </summary>
        public ICommand ChangePrevIndexCommand
        {
            get
            {
                if (this.changePrevIndexCommand == null)
                {
                    this.changePrevIndexCommand = new RelayCommand(this.HandleChangePrevIndexCommand);
                }

                return this.changePrevIndexCommand;
            }
        }

        private void HandleChangePrevIndexCommand(object obj)
        {
            if (this.CurrentStep > 0)
            {
                this.CurrentStep--;
            }
        }

        #endregion

        private int currentStep;

        /// <summary>
        /// Current step index
        /// </summary>
        public int CurrentStep
        {
            get
            {
                return this.currentStep;
            }

            set
            {
                this.currentStep = value;
                this.OnPropertyChanged();
            }
        }

        private ViewControllerDetailsViewModel viewControllerDetailsViewModel;

        /// <summary>
        /// The ViewControllerDetailsViewModel
        /// </summary>
        public ViewControllerDetailsViewModel ViewControllerDetailsViewModel
        {
            get
            {
                if (this.viewControllerDetailsViewModel == null)
                {
                    this.viewControllerDetailsViewModel = new ViewControllerDetailsViewModel(this.Context);
                }

                return this.viewControllerDetailsViewModel;
            }

            set
            {
                this.viewControllerDetailsViewModel = value;
                this.OnPropertyChanged();
            }
        }

        private ControlConfigurationViewModel controlConfigurationViewModel;

        /// <summary>
        /// ControlConfigurationViewModel
        /// </summary>
        public ControlConfigurationViewModel ControlConfigurationViewModel
        {
            get
            {
                if (this.controlConfigurationViewModel == null)
                {
                    this.controlConfigurationViewModel = new ControlConfigurationViewModel();
                }

                return this.controlConfigurationViewModel;
            }

            set
            {
                this.controlConfigurationViewModel = value; 
                this.OnPropertyChanged(); 
            }
        }
        
        /// <summary>
        /// The code generation context
        /// </summary>
        public CodeGenerationContext Context { get; private set; }
    }
}
