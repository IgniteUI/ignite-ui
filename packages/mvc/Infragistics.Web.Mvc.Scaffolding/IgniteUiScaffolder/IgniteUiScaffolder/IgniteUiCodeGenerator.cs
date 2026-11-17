using Microsoft.AspNet.Scaffolding.NuGet;
using NuGet;

namespace IgniteUiScaffolder
{
    using System;
    using System.Collections.Generic;
    using System.IO;
    using System.Linq;
    using System.Text.RegularExpressions;

    using EnvDTE;

    using Models.Grid;
    using UI;
    using Utils;
    using ViewModels;

    using Microsoft.AspNet.Scaffolding;

    /// <summary>
    /// 
    /// </summary>
    public class IgniteUiCodeGenerator : CodeGenerator
    {
        /// <summary>
        /// 
        /// </summary>
        private ScaffoldItemConfigurationViewModel viewModel;

        /// <summary>
        /// Initializes a new instance of the <see cref="IgniteUiCodeGenerator"/> class. 
        /// Constructor for the custom code generator
        /// </summary>
        /// <param name="context">
        /// Context of the current code generation operation based on how scaffolder was invoked(such as selected project/folder) 
        /// </param>
        /// <param name="information">
        /// Code generation information that is defined in the factory class.
        /// </param>
        /// <param name="isControllerGenerator">
        /// Marks if controller should be generated
        /// </param>
        public IgniteUiCodeGenerator(
            CodeGenerationContext context,
            CodeGeneratorInformation information,
            bool isControllerGenerator = false)
            : base(context, information)
        {
            this.viewModel = new ScaffoldItemConfigurationViewModel(Context);

            this.viewModel.ViewControllerDetailsViewModel.IsGenerateControllerEnabled = isControllerGenerator;
            this.viewModel.ViewControllerDetailsViewModel.IsPartialView = !isControllerGenerator;
        }


        /// <summary>
        /// Any UI to be displayed after the scaffolder has been selected from the Add Scaffold dialog.
        /// Any validation on the input for values in the UI should be completed before returning from this method.
        /// </summary>
        /// <returns></returns>
        public override bool ShowUIAndValidate()
        {
            // Bring up the selection dialog and allow user to select a model type
            ScaffoldItemConfigurationWindow window = new ScaffoldItemConfigurationWindow(this.viewModel);
            bool? showDialog = window.ShowDialog();
            return showDialog ?? false;
        }

        /// <summary>
        /// This method is executed after the ShowUIAndValidate method, and this is where the actual code generation should occur.
        /// In this example, we are generating a new file from t4 template based on the ModelType selected in our UI.
        /// </summary>
        public override void GenerateCode()
        {
            // Get the selected code type
            var selectedModel = ((CodeType)this.viewModel.ViewControllerDetailsViewModel.SelectedModelCodeType);
            var modelType = selectedModel.FullName;
            var gridModel = (this.viewModel.ControlConfigurationViewModel.SelectedControlViewModel as GridConfigurationViewModel).GridModel;

            var properties = selectedModel.Members.Cast<CodeElement>()
                                    .Where(e => e.Kind == vsCMElement.vsCMElementProperty)
                                    .Cast<CodeProperty>()
                                    .ToList();

            // D.G. 26.10.2015 fixed #207863
            var primaryKey = properties.FirstOrDefault(p => p.Attributes.Cast<CodeElement>()
                        .Any(a => a.FullName == "System.ComponentModel.DataAnnotations.KeyAttribute") ||
                        Regex.IsMatch(p.Name, ".*id", RegexOptions.IgnoreCase));

            var entitiesName = this.viewModel.ViewControllerDetailsViewModel.EntitiesName;
            var areScriptsIncluded = this.viewModel.ViewControllerDetailsViewModel.AreScriptsIncluded;
            var useIgLoader = this.viewModel.ViewControllerDetailsViewModel.UseIgLoader;

            var selectedTheme = this.viewModel.ViewControllerDetailsViewModel.SelectedTheme;
            var stylesheets = selectedTheme.Stylesheets.ToList();
            var selectedThemeId = selectedTheme.Id;

            var useLayoutPage = this.viewModel.ViewControllerDetailsViewModel.IsUseLayoutPageEnabled;
            var selectedLayoutPagePath = this.viewModel.ViewControllerDetailsViewModel.SelectedLayoutPagePath ?? string.Empty;

            // Setup the scaffolding item creation parameters to be passed into the T4 template.
            var gridParameters = new Dictionary<string, object>()
            {
                {
                    "Stylesheets",
                    stylesheets
                },
                { 
                    /* This value should match the parameter in T4 */
                    "ModelType", 
                    
                    /* This is the value passed */ 
                    modelType
                },
                {
                    "EntitiesName",
                    entitiesName ?? string.Empty
                },
                {
                    "GridModel",
                    gridModel
                },
                {
                    "PrimaryKey",
                    primaryKey == null ? string.Empty : primaryKey.Name
                },
                {
                    "ModelProperties",                    
                    properties
                },
                {
                    "AreScriptsIncluded",
                    areScriptsIncluded
                },
                {
                    "UseIgLoader",
                    useIgLoader
                },
                {
                    "ThemeId",
                    selectedThemeId
                },
                {
                    "UseLayoutPage",
                    useLayoutPage
                },
                {
                    "SelectedLayoutPagePath",
                    selectedLayoutPagePath
                }
            };


            var igniteUiIMporter = new IgniteUiImporter();
            igniteUiIMporter.ImportDlls();

            if (areScriptsIncluded || useIgLoader)
            {
                igniteUiIMporter.ImportStylesheetsAndScripts();
            }

            DTE dte = (DTE)this.ServiceProvider.GetService(typeof(DTE));

            InstalljQueryUi();

            var selectedItem = dte.SelectedItems.Item(1);
            string directory;

            if (this.viewModel.ViewControllerDetailsViewModel.IsGenerateControllerEnabled)
            {
                var controllerParameters = new Dictionary<string, object>()
                {
                    {
                        "ControllerName",
                        this.viewModel.ViewControllerDetailsViewModel.ControllerName
                    },
                    {
                        "ViewName",
                        this.viewModel.ViewControllerDetailsViewModel.ViewName
                    },
                    {
                        "Namespace",
                        this.Context.ActiveProject.Properties.Item("DefaultNamespace").Value.ToString()                    
                    },
                    {
                        "ModelType",
                        modelType
                    },
                    {
                        "EntitiesName",
                        entitiesName ?? string.Empty
                    },
                    {
                        "ModelProperties",
                        properties
                    },
                    {
                        "DataContext",
                        ((CodeType)this.viewModel.ViewControllerDetailsViewModel.SelectedDataContextCodeType).FullName
                    },
                    {
                        "IsUpdatingEnabled",
                        gridModel.Updating.IsEnabled
                    },
                    {
                        "EnableAddRow",
                        gridModel.Updating.EnableAddRow
                    },
                    {
                        "EnableDeleteRow",
                        gridModel.Updating.EnableDeleteRow
                    },
                    {
                        "EnableEditing",
                        gridModel.Updating.EditMode != GridEditMode.None
                    }
                };

                this.AddFileFromTemplate(
                    this.Context.ActiveProject,
                    string.Format("{1}{0}{2}", Path.DirectorySeparatorChar, "Controllers", this.viewModel.ViewControllerDetailsViewModel.ControllerName),
                    "GridController",
                    controllerParameters,
                    skipIfExists: false);

                directory = "Views" + Path.DirectorySeparatorChar + this.viewModel.ViewControllerDetailsViewModel.ControllerName;
            }
            else
            {
                if (this.viewModel.ViewControllerDetailsViewModel.IsPartialView)
                {
                    directory = string.Format("Views{0}Shared", Path.DirectorySeparatorChar);
                }
                else if (selectedItem.ProjectItem == null)
                {
                    directory = "Views";
                }
                else
                {
                    directory = selectedItem.ProjectItem.GetFullPath();
                    var projectPath = this.Context.ActiveProject.GetFullPath();
                    directory = directory.Substring(projectPath.Length);
                }
            }

            if (directory.EndsWith("Controller", StringComparison.InvariantCultureIgnoreCase))
            {
                var contollerTokenIndexStart = directory.LastIndexOf(
                "Controller",
                StringComparison.InvariantCultureIgnoreCase);
                directory = directory.Remove(contollerTokenIndexStart);
            }

            this.AddFileFromTemplate(
                this.Context.ActiveProject,

                string.Format("{1}{0}{2}", Path.DirectorySeparatorChar, directory, this.viewModel.ViewControllerDetailsViewModel.ViewName),

                // "Views" + Path.DirectorySeparatorChar + "Index",
                "Grid",
                gridParameters,
                skipIfExists: false);
        }

        /// <summary>
        /// Add jQuery UI dependency
        /// </summary>
        private void InstalljQueryUi()
        {
            var repositoryUrl = "https://packages.nuget.org/api/v2";
            var packageId = "jQuery.UI.Combined";
            var packageVersion = "1.10.4";

            INuGetService nuGetService = (INuGetService)this.ServiceProvider.GetService(typeof(INuGetService));
            nuGetService.InstallPackage(DteHelpers.GetActiveProject(DteHelpers.GetActiveIde()),
                new NuGetPackage(packageId, packageVersion, new NuGetSourceRepository(repositoryUrl)));
        }
    }
}
