namespace IgniteUiScaffolder.ViewModels
{
    using System.Collections.Generic;
    using System.ComponentModel.DataAnnotations;
    using System.IO;
    using System.Linq;
    using System.Reflection;
    using System.Text.RegularExpressions;
    using System.Windows.Input;

    using EnvDTE;

    using Commands;
    using Localization;
    using Models;

    using Microsoft.AspNet.Scaffolding;
    using Microsoft.AspNet.Scaffolding.EntityFramework;

    using Newtonsoft.Json;

    using ProjectBrowserWindow = UI.ProjectBrowserWindow;

    /// <summary>
    /// The logic for the ViewControllerDetails view
    /// </summary>
    public class ViewControllerDetailsViewModel : ValidationViewModel
    {
        // D.G. 14 July Bug #221938 1.The default view name is View, should be Index
        private const string DefaultViewName = "Index";

        private const string DefaultControllerName = "ScaffoldController";

        private string viewName;
        private CodeType selectedModel;
        private CodeType selectedDataContext;

        /// <summary>
        /// Default constructor
        /// </summary>
        /// <param name="context">The code generation context</param>
        public ViewControllerDetailsViewModel(CodeGenerationContext context)
        {
            this.Context = context;
            this.ViewName = DefaultViewName;
            this.ControllerName = DefaultControllerName;
            this.IsGenerateControllerEnabled = false;
            this.IsPartialView = true;
            this.ValidateProperty(this.SelectedModelCodeType, "SelectedModelCodeType");
        }

        /// <summary>
        /// The name of the view
        /// </summary>
        [Required(ErrorMessageResourceType = typeof(ViewControllerDetailsViewModelValidation),
            ErrorMessageResourceName = "ViewName_Required")]
        public string ViewName
        {
            get
            {
                return this.viewName;
            }

            set
            {
                this.viewName = value;
                this.ValidateProperty(value);
                this.OnPropertyChanged();
            }
        }

        private string contollerName;

        /// <summary>
        /// The name of the controller
        /// </summary>
        [Required(ErrorMessageResourceType = typeof(ViewControllerDetailsViewModelValidation), 
            ErrorMessageResourceName = "ControllerName_Required")]
        public string ControllerName
        {
            get
            {
                return this.contollerName;
            }

            set
            {
                if (value.EndsWith("Controller") && value.Length > "Controller".Length)
                {
                    this.contollerName = value;
                }

                if (this.IsGenerateControllerEnabled)
                {
                    this.ValidateProperty(value);
                }

                this.OnPropertyChanged();
            }
        }

        private string entitiesName;

        /// <summary>
        /// The name of the entities
        /// </summary>
        public string EntitiesName
        {
            get
            {
                return this.entitiesName;
            }
        }

        private void UpdateEnitityName()
        {
            if (this.SelectedModelCodeType == null || this.SelectedDataContextCodeType == null)
            {
                return;
            }

            var selectedDataContext = (CodeType)SelectedDataContextCodeType;
            var regEx = new Regex(@"DbSet\<(.*?)\>");
            
            var codeProperty = selectedDataContext.Children
                .Cast<CodeElement>()
                .Where(i => i.Kind == vsCMElement.vsCMElementProperty)
                .Cast<CodeProperty>()
                .FirstOrDefault(i => regEx.IsMatch(i.Type.AsString)
                    && regEx.Match(i.Type.AsString).Groups[1].Value ==
                    ((CodeType)this.SelectedModelCodeType).FullName);

            if (codeProperty == null)
            {
                return;
            }

            this.entitiesName = codeProperty.Name;
        }

        private void UpdateControllerName()
        {
            if (this.EntitiesName == null)
            {
                return;
            }

            this.ControllerName = this.EntitiesName + "Controller";
        }

        private bool isPartialView;

        /// <summary>
        /// Marks if the view should be partial
        /// </summary>
        public bool IsPartialView
        {
            get
            {
                return this.isPartialView;
            }

            set
            {
                this.isPartialView = value;
                this.OnPropertyChanged();
            }
        }

        private bool areScriptsIncluded;

        /// <summary>
        /// Marks if the scripts should included
        /// </summary>
        public bool AreScriptsIncluded
        {
            get
            {
                return this.areScriptsIncluded;

            }

            set
            {
                this.areScriptsIncluded = value;
                this.OnPropertyChanged();
                
                if (value)
                {
                    this.UseIgLoader = false;
                }
            }
        }

        private bool useIgLoader;

        /// <summary>
        /// Marks if the loader should be used
        /// </summary>
        public bool UseIgLoader
        {
            get
            {
                return this.useIgLoader;
            }
            
            set
            {
                this.useIgLoader = value;
                this.OnPropertyChanged();

                if (value)
                {
                    this.AreScriptsIncluded = false;
                }
            }
        }

        private bool isUseLayoutPageEnabled;

        /// <summary>
        /// Makrs if page layout is enabled
        /// </summary>
        public bool IsUseLayoutPageEnabled
        {
            get
            {
                return this.isUseLayoutPageEnabled;
            }

            set
            {
                this.isUseLayoutPageEnabled = value;
                this.OnPropertyChanged();
            }
        }

        private ICommand openSelectLayoutBrowserCommand;

        /// <summary>
        /// Command for opening a browser for layout selection
        /// </summary>
        public ICommand OpenSelectLayoutBrowserCommand
        {
            get
            {
                if (this.openSelectLayoutBrowserCommand == null)
                {
                    this.openSelectLayoutBrowserCommand = new RelayCommand(this.HandleOpenSelectLayoutBrowser);
                }

                return this.openSelectLayoutBrowserCommand;
            }

            set
            {
                this.openSelectLayoutBrowserCommand = value;
            }
        }

        private void HandleOpenSelectLayoutBrowser(object obj)
        {
            var projectBrowserWindow = new ProjectBrowserWindow();
            var projectBrowserViewModel = new ProjectBrowserViewModel();
            projectBrowserWindow.DataContext = projectBrowserViewModel;
            projectBrowserWindow.OkButton.Click += (sender, args) =>
                {
                    this.SelectedLayoutPagePath = projectBrowserViewModel.SelectedLayoutPagePath;
                    projectBrowserWindow.Close();
                };

            projectBrowserWindow.ShowDialog();
        }

        private string selectedLayoutPagePath;

        /// <summary>
        /// The path of the selected layout
        /// </summary>
        public string SelectedLayoutPagePath
        {
            get
            {
                return this.selectedLayoutPagePath;
            }

            set
            {
                this.selectedLayoutPagePath = value;
                this.OnPropertyChanged();
            }
        }

        private bool isGenerateControllerEnabled;

        /// <summary>
        /// Marks if controller will be generated
        /// </summary>
        public bool IsGenerateControllerEnabled
        {
            get
            {
                return this.isGenerateControllerEnabled;
            }

            set
            {
                this.isGenerateControllerEnabled = value;
                this.OnPropertyChanged();

                if (!value)
                {
                    this.ClearError("ControllerName");
                    this.OnPropertyChanged("ControllerName");
                    this.ClearError("SelectedDataContextCodeType");
                    this.OnPropertyChanged("SelectedDataContextCodeType");
                }
                else
                {
                    this.ValidateProperty(this.ControllerName, "ControllerName");
                    this.ValidateProperty(this.SelectedDataContextCodeType, "SelectedDataContextCodeType");
                }
            }
        }

        /// <summary>
        /// The CodeGeneration context
        /// </summary>
        public CodeGenerationContext Context { get; set; }

        /// <summary>
        /// The type of the selected model
        /// </summary>
        [Required(ErrorMessageResourceType = typeof(ViewControllerDetailsViewModelValidation),
            ErrorMessageResourceName = "Model_Required")]
        public object SelectedModelCodeType
        {
            get
            {
                return this.selectedModel;
            }

            set
            {
                this.selectedModel = (CodeType)value;
                this.ValidateProperty(value);
                this.OnPropertyChanged();
                this.UpdateEnitityName();
                this.UpdateControllerName();
            }
        }

        /// <summary>
        /// The type of the selected data context
        /// </summary>
        [Required(ErrorMessageResourceType = typeof(ViewControllerDetailsViewModelValidation), 
            ErrorMessageResourceName = "DataContext_Required")]
        public object SelectedDataContextCodeType
        {
            get
            {
                return this.selectedDataContext;
            }

            set
            {
                this.selectedDataContext = (CodeType)value;
                this.OnPropertyChanged();

                if (this.IsGenerateControllerEnabled)
                {
                    this.ValidateProperty(value);
                }

                this.UpdateEnitityName();
                this.UpdateControllerName();
            }
        }

        /// <summary>
        /// Enumeration of the DataContexts in current project
        /// </summary>
        public IEnumerable<CodeType> DataContexts
        {
            get
            {
                ICodeTypeService codeTypeService = (ICodeTypeService)this.Context
                    .ServiceProvider.GetService(typeof(ICodeTypeService));

                var dataContexts =
                    codeTypeService.GetAllCodeTypes(this.Context.ActiveProject)
                        .Where(codeType => codeType.IsValidDbContextType())
                        .ToList();

                this.SelectedDataContextCodeType = dataContexts.FirstOrDefault();

                return dataContexts;
            }
        }


        /// <summary>
        /// Enumeration of the Models in the DataContext
        /// </summary>
        public IEnumerable<CodeType> Models
        {
            get
            {
                ICodeTypeService codeTypeService = (ICodeTypeService)this.Context
                    .ServiceProvider.GetService(typeof(ICodeTypeService));

                var models =
                    codeTypeService.GetAllCodeTypes(this.Context.ActiveProject)
                        .Where(codeType => codeType.IsValidWebProjectEntityType());

                this.SelectedModelCodeType = models.FirstOrDefault();

                return models;
            }
        }

        private IgniteUiTheme selectedTheme;

        /// <summary>
        /// The selected theme of Ignite UI
        /// </summary>
        [Required(ErrorMessageResourceType = typeof(ViewControllerDetailsViewModelValidation), 
            ErrorMessageResourceName = "Theme_Required")]
        public IgniteUiTheme SelectedTheme
        {
            get
            {
                return this.selectedTheme;
            }

            set
            {
                this.selectedTheme = value;
                this.OnPropertyChanged();
            }
        }

        /// <summary>
        /// Enumeration of Ignite UI themes
        /// </summary>
        public IEnumerable<IgniteUiTheme> Themes
        {
            get
            {
                string path = Path.Combine(Path.GetDirectoryName(Assembly.GetExecutingAssembly().Location),
                    string.Format("JsonMetaData{0}themes.json", Path.DirectorySeparatorChar));


                var file = File.ReadAllText(path);
                var themes = JsonConvert.DeserializeObject<IEnumerable<IgniteUiTheme>>(file);

                this.SelectedTheme = themes.FirstOrDefault(t => t.IsDefault);

                return themes;
            }
        }
    }
}
