namespace IgniteUiScaffolder.ViewModels
{
    using System.Collections.ObjectModel;
    using System.Linq;
    using System.Text;

    using EnvDTE;

    using Models;

    using Microsoft.VisualStudio.Shell;

    /// <summary>
    /// The logic for the Projectbrowser View
    /// </summary>
    public class ProjectBrowserViewModel : BaseViewModel
    {
        /// <summary>
        /// Default constructor
        /// </summary>
        public ProjectBrowserViewModel()
        {
            var projects = GetActiveIDE().Solution.Projects;

            var project = projects.Item(1);

            this.Directories = new ObservableCollection<ProjectDirectory>();

            this.GetProjectDirectories(project.ProjectItems, this.Directories);
        }

        /// <summary>
        /// Gets the project directories in the <see cref="Directories"/> collection by using recursion
        /// </summary>
        /// <param name="projectItems">The project items for te current project</param>
        /// <param name="directories">
        /// The <see cref="Directories"/> collection where project will be stored
        /// </param>
        /// <param name="parentDirectory">
        /// The parrent directory if there is such
        /// </param>

        private void GetProjectDirectories(ProjectItems projectItems, ObservableCollection<ProjectDirectory> directories, ProjectDirectory parentDirectory = null)
        {          
            foreach (ProjectItem projectItem in projectItems)
            {
                if (projectItem.Kind == Constants.vsProjectItemKindPhysicalFolder)
                {
                    var projectDirectory = new ProjectDirectory(projectItem);
                    projectDirectory.ParentDirectory = parentDirectory;
                    directories.Add(projectDirectory);

                    if (projectItems.Count > 0)
                    {
                        this.GetProjectDirectories(projectItem.ProjectItems, projectDirectory.SubDirectories, projectDirectory);
                    }
                }
            }
        }

        /// <summary>
        /// Gets a reference to the current IDE
        /// </summary>
        /// <returns>Reference to the current DTE object</returns>
        public static DTE GetActiveIDE()
        {
            // Get an instance of currently running Visual Studio IDE.
            DTE dte2 = Package.GetGlobalService(typeof(DTE)) as DTE;
            return dte2;
        }

        private ObservableCollection<ProjectDirectory> directories;

        /// <summary>
        /// Collection of project directories
        /// </summary>
        public ObservableCollection<ProjectDirectory> Directories
        {
            get
            {
                return this.directories; 
            }
            set
            {
                this.directories = value; 
                this.OnPropertyChanged();
            }
        }

        private object[] selectedDirectories;

        /// <summary>
        /// Collection of selected directories
        /// </summary>
        public object[] SelectedDirectories
        {
            get
            {
                return this.selectedDirectories;
            }

            set
            {
                this.selectedDirectories = value;
                this.OnPropertyChanged();
                this.GetViews();
            }
        }

        private void GetViews()
        {
            var selectedDirectory = this.SelectedDirectories.FirstOrDefault() as ProjectDirectory;

            if (selectedDirectory == null)
            {
                return;
            }

            this.Views = new ObservableCollection<RazorView>();

            foreach (ProjectItem projectItem in selectedDirectory.ProjectItem.ProjectItems)
            {
                if (projectItem.Kind == Constants.vsProjectItemKindPhysicalFile &&
                    (projectItem.Name.Contains(".cshtml") || projectItem.Name.Contains(".vbhtml")))
                {
                    this.Views.Add(new RazorView { Name = projectItem.Name });
                }
            }
        }

        private ObservableCollection<RazorView> views;

        /// <summary>
        /// Collection of Views
        /// </summary>
        public ObservableCollection<RazorView> Views
        {
            get
            {
                return this.views; 
            }
            set
            {
                this.views = value;
                this.OnPropertyChanged();
            }
        }

        private RazorView selectedView;

        /// <summary>
        /// Selected view
        /// </summary>
        public RazorView SelectedView
        {
            get
            {
                return this.selectedView; 
            }

            set
            {
                this.selectedView = value; 
                this.OnPropertyChanged();
                this.SetSelectedLayoutPath();
            }
        }

        /// <summary>
        /// Sets selected layout
        /// </summary>
        public void SetSelectedLayoutPath()
        {
            if (this.SelectedView == null)
            {
                return;
            }

            var buffer = new StringBuilder();

            var currentDirectory = (ProjectDirectory)this.SelectedDirectories[0];

            while (currentDirectory != null)
            {
                buffer.Insert(0, string.Format("{0}/", currentDirectory.ProjectItem.Name));
                currentDirectory = currentDirectory.ParentDirectory;
            }

            buffer.Insert(0, "~/");
            buffer.Append(this.SelectedView.Name);

            this.SelectedLayoutPagePath = buffer.ToString();
        }

        private string selectedVeiwPath;

        /// <summary>
        /// Get selected layout page
        /// </summary>
        public string SelectedLayoutPagePath
        {
            get
            {
                return this.selectedVeiwPath;
            }
            set
            {
                this.selectedVeiwPath = value;
                this.OnPropertyChanged();
            }
        }
    }
}
