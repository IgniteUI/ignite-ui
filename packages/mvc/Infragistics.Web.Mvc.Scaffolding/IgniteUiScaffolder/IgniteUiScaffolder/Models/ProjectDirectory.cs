namespace IgniteUiScaffolder.Models
{
    using System.Collections.ObjectModel;

    using EnvDTE;

    public class ProjectDirectory
    {
        public ProjectDirectory(ProjectItem projectItem)
        {
            this.ProjectItem = projectItem;
            this.SubDirectories = new ObservableCollection<ProjectDirectory>();
        }

        public ProjectDirectory ParentDirectory { get; set; }

        public ProjectItem ProjectItem { get; set; }

        public ObservableCollection<ProjectDirectory> SubDirectories { get; set; }
    }
}