namespace IgniteUiScaffolder.Utils
{
    using System;

    using EnvDTE;

    using Microsoft.VisualStudio.Shell;

    using VSLangProj;

    /// <summary>
    /// Some DTE Helpers
    /// </summary>
    public class DteHelpers
    {
        /// <summary>
        /// Gets Active IDE
        /// </summary>
        /// <returns>
        /// Reference to current active Ide
        /// </returns>
        public static DTE GetActiveIde()
        {
            DTE dte = Package.GetGlobalService(typeof(DTE)) as DTE;

            return dte;
        }

        /// <summary>
        /// Gets the active project
        /// </summary>
        /// <param name="dte">A reference to the IDE object</param>
        /// <returns>
        /// The active project in the solution
        /// </returns>
        public static Project GetActiveProject(DTE dte)
        {
            Project activeProject = null;

            var activeSolutionProjects = dte.ActiveSolutionProjects as Array;

            if (activeSolutionProjects != null && activeSolutionProjects.Length > 0)
            {
                activeProject = activeSolutionProjects.GetValue(0) as Project;
            }

            return activeProject;
        }

        /// <summary>
        /// Adds class library reference to the project and copies it to the bin directory
        /// </summary>
        /// <param name="project">The project</param>
        /// <param name="libraryPath">The class library path</param>
        public static void AddReferenceToProject(Project project, string libraryPath)
        {
            VSProject vsProject = (VSProject)project.Object;
            var reference = vsProject.References.Add(libraryPath);
            reference.CopyLocal = true;
        }
    }
}