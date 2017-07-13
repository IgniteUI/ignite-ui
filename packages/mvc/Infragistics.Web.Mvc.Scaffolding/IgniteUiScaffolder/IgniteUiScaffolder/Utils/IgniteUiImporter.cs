namespace IgniteUiScaffolder.Utils
{
    using System;
    using System.Collections.Generic;
    using System.IO;
    using System.Linq;
    using System.Text.RegularExpressions;

    using EnvDTE;

    using Models;

    using Microsoft.AspNet.Scaffolding;
    using Microsoft.Win32;

    /// <summary>
    /// Util class for importing Ignite UI into the project
    /// </summary>
    public class IgniteUiImporter
    {
        /// <summary>
        /// Regex for matching Ignite UI version
        /// </summary>
        private static readonly Regex IgniteUiVersionRegex = new Regex(@"^Ignite UI \d{4}.\d{1}$");

        /// <summary>
        /// Ignite UI registry install path
        /// </summary>
        private const string RegistryKeyOfUninstall = @"SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall";

        /// <summary>
        /// Default constructor
        /// </summary>
        public IgniteUiImporter()
        {
            this.GetIgniteUiInstalledVersions();
        }

        /// <summary>
        /// Collection of the installed version
        /// </summary>
        private ISet<IgniteUiVersion> IgniteUiInstalledVersions { get; set; }

        /// <summary>
        /// The highest Ignite UI version
        /// </summary>
        private IgniteUiVersion HighestIgniteUiVersion { get; set; }

        /// <summary>
        /// Gets the Ignite UI installed version on the machine
        /// </summary>
        private void GetIgniteUiInstalledVersions()
        {
            this.IgniteUiInstalledVersions = new HashSet<IgniteUiVersion>();

            using (var key = Registry.LocalMachine.OpenSubKey(RegistryKeyOfUninstall))
            {
                if (key == null)
                {
                    return;
                }

                foreach (var subkeyName in key.GetSubKeyNames())
                {
                    using (var subkey = key.OpenSubKey(subkeyName))
                    {
                        if (subkey == null)
                        {
                            continue;
                        }

                        var displayName = subkey.GetValue("DisplayName");

                        if (displayName != null && IgniteUiVersionRegex.IsMatch(displayName.ToString()))
                        {
                            var version = subkey.GetValue("DisplayVersion").ToString();
                            var installLocation = subkey.GetValue("InstallLocation").ToString();

                            this.IgniteUiInstalledVersions.Add(new IgniteUiVersion(version, installLocation));
                        }
                    }
                }
            }
        }

        /// <summary>
        /// Gets the path of highest version of Ignite UI installed on the machine
        /// </summary>
        /// <returns>
        /// If there is no any version of Ignite UI 
        /// <exception cref="System.InvalidOperationException">InvalidOperationException is thrown</exception>
        /// If the path is invalid
        /// <exception cref="System.IO">IOException is thrown</exception>
        /// else returns the path to the installation directory
        /// </returns>
        private string GetIgniteUiDirectoryPath()
        {
            this.HighestIgniteUiVersion = this.IgniteUiInstalledVersions.OrderByDescending(v => v.Version).FirstOrDefault();

            if (this.HighestIgniteUiVersion == null)
            {
                throw new InvalidOperationException("No Ignite UI product found installed on machine.");
            }

            var igniteInstalledPath = this.HighestIgniteUiVersion.InstallLocation + "20" +
                HighestIgniteUiVersion.Version.Substring(0, HighestIgniteUiVersion.Version.LastIndexOf(".")) +
                Path.DirectorySeparatorChar + "Ignite UI";

            if (!Directory.Exists(igniteInstalledPath))
            {
                throw new IOException(string.Format("No such directory {0}", igniteInstalledPath));
            }

            return igniteInstalledPath;
        }

        /// <summary>
        /// Imports Infragistics.Web.Mvc to the project
        /// If <exception cref="System.NotSupportedException">If there is no reference to System.Web.Mvc not supported exception is thrown</exception>
        /// </summary>
        public void ImportDlls()
        {
            var activeIde = DteHelpers.GetActiveIde();
            var activeProject = DteHelpers.GetActiveProject(activeIde);

            var mvcReference = activeProject.GetAssemblyReference("System.Web.Mvc");

            if (mvcReference == null)
            {
                throw new NotSupportedException("No System.Web.Mvc reference to project");
            }

            var igniteUiDllDirectoryPath = this.GetIgniteUiDirectoryPath() + string.Format("{0}MVC{0}MVC{1}{0}Bin{0}Infragistics.Web.Mvc.dll", Path.DirectorySeparatorChar, mvcReference.MajorVersion);

            if (!File.Exists(igniteUiDllDirectoryPath))
            {
                return;
            }

            var reference = activeProject.GetAssemblyReference("Infragistics.Web.Mvc");

            if (reference != null &&
                !reference.Version.EndsWith(this.HighestIgniteUiVersion.Version))
            {
                reference.Remove();
            }

            DteHelpers.AddReferenceToProject(activeProject, igniteUiDllDirectoryPath);
        }

        /// <summary>
        /// Imports Ignite UI stlyes and scripts
        /// </summary>
        public void ImportStylesheetsAndScripts()
        {
            this.ImportStylesheets();
            this.ImportScripts();
        }

        /// <summary>
        /// Imports Ignite UI styles
        /// </summary>
        private void ImportStylesheets()
        {
            this.ImportIgniteUiResources("css", "Content");
        }

        /// <summary>
        /// Imports Ignite UI scripts
        /// </summary>
        private void ImportScripts()
        {
            this.ImportIgniteUiResources("js", "Scripts");
        }

        /// <summary>
        /// Imports IgniteUi resorces to directory if the directory exists
        /// </summary>
        /// <param name="sourcePath">The path from where the resources will be copied</param>
        /// <param name="destinationPath">The path to where the resources will be copied</param>
        private void ImportIgniteUiResources(string sourcePath, string destinationPath)
        {
            var igniteUiResourcePath = this.GetIgniteUiDirectoryPath() + string.Format("{0}{1}", Path.DirectorySeparatorChar, sourcePath);

            if (!Directory.Exists(igniteUiResourcePath))
            {
                return;
            }

            var activeIde = DteHelpers.GetActiveIde();
            var activeProject = DteHelpers.GetActiveProject(activeIde);

            var igniteUiResource = activeProject.ProjectItems.Cast<ProjectItem>().FirstOrDefault(i => i.Name == destinationPath);

            if (igniteUiResource == null)
            {
                return;
            }

            if (Directory.Exists(igniteUiResource.GetFullPath() + Path.DirectorySeparatorChar + "Infragistics"))
            {
                return;
            }

            var infragistics = igniteUiResource.ProjectItems.AddFolder("Infragistics");

            infragistics.ProjectItems.AddFromDirectory(igniteUiResourcePath);
        }
    }
}
