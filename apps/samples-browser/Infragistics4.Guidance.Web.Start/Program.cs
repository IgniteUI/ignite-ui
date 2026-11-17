using System;
using System.IO;
using System.Runtime.InteropServices;
using System.Text;
using System.Threading;
using System.Windows.Forms;

namespace Infragistics4.Guidance.Web.Start
{
    /// <summary>
    /// Contains code to start the application and shared methods &amp; properties.
    /// </summary>
    internal static class Program
    {
        #region Native Interop
        [DllImport("shfolder.dll", CharSet = CharSet.Auto)]
        static extern int SHGetFolderPath(IntPtr hwndOwner, int nFolder, IntPtr hToken, int dwFlags, StringBuilder lpszPath);
        const int CSIDL_COMMON_DOCUMENTS = 0x002E;
        #endregion

        #region Fields & Properties
        static string _AllUsersDocumentsPath;
        /// <summary>
        /// Gets the path to the All Users/Public/Shared Documents.
        /// </summary>
        public static string AllUsersDocumentsPath
        {
            get
            {
                if (_AllUsersDocumentsPath == null)
                {
                    StringBuilder lpszPath = new StringBuilder(260);
                    SHGetFolderPath(IntPtr.Zero, CSIDL_COMMON_DOCUMENTS, IntPtr.Zero, 0, lpszPath);
                    _AllUsersDocumentsPath = lpszPath.ToString();
                    if (!_AllUsersDocumentsPath.EndsWith("\\"))
                        _AllUsersDocumentsPath += "\\";
                }
                return _AllUsersDocumentsPath;
            }
        }

        /// <summary>
        /// This can be used to bind to any available port.
        /// </summary>
        public const int ANY_AVAILABLE_PORT_NUMBER = 0;
        #endregion

        #region Methods
        /// <summary>
        /// The main entry point for the application.
        /// </summary>
        [STAThread, LoaderOptimization(LoaderOptimization.MultiDomainHost)]
        public static int Main(string[] args)
        {
            //var asm20 = System.Reflection.Assembly.Load("WebDev.WebHost, Version=9.0.0.0, Culture=neutral, PublicKeyToken=b03f5f7f11d50a3a");
            //var asm40 = System.Reflection.Assembly.Load("WebDev.WebHost40, Version=10.0.0.0, Culture=neutral, PublicKeyToken=b03f5f7f11d50a3a");

            CommandLine cmdLine = new CommandLine(args);
            // auto is required to run automatically from command line
            bool autoRun = cmdLine.Options["auto"] != null;
            // we can always show help
            if (cmdLine.ShowHelp)
            {
                ShowUsage();
                return 0;
            }

            // get virtual path
            string virtualPath = (string)cmdLine.Options["vpath"];
            if (string.IsNullOrEmpty(virtualPath))
            {
                virtualPath = "/igSamples"; // default to igSamples
            }
            else if (autoRun && !virtualPath.StartsWith("/", StringComparison.Ordinal))
            {
                ShowUsage();
                return -1;
            }

            // get physical path
            string path = (string)cmdLine.Options["path"];
            if (path != null)
            {
                path = path.Trim();
            }
            if (string.IsNullOrEmpty(path))
            {
                // default to all users documents + company + product + aspnet samples
                //path = AllUsersDocumentsPath + 
                //    CompanyRelativeDirectory + 
                //    ProductRelativeDirectory + 
                //    SamplesRelativeDirectory;
                path = Application.StartupPath; // default to app path
            }
            if (!Directory.Exists(path))
            {
                if (autoRun)
                {
                    ShowMessage(string.Format(Resources.Common.DirectoryDoesNotExist, new object[] { path }));
                    return -2;
                }
                else // fallback default to all users docs
                    path = AllUsersDocumentsPath;
            }

            // get port
            int port = ANY_AVAILABLE_PORT_NUMBER; // default to any port
            string s = (string)cmdLine.Options["port"];
            if (s != null)
                s = s.Trim();
            if (!string.IsNullOrEmpty(s)) // parse & validate
            {
                int tryPort;
                if (int.TryParse(s, out tryPort) && port >= 1 && port <= 0xffff) // port is valid
                    port = tryPort;
                else if (autoRun)
                {
                    ShowMessage(string.Format(Resources.Common.InvalidPort, new object[] { s }));
                    return -3;
                }

            }

            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            Application.ThreadException += Application_ThreadException;

            Main m = new Main(port, virtualPath, path);
            if (autoRun) // go ahead and start the server and open browser to it
                m.Start(true);
            else // show form for input
                m.Restore();
            Application.Run(m);
            return 0;
        }

        private static void ShowUsage()
        {
            ShowMessage(Resources.Common.Usage_Title +
                Resources.Common.Usage +
                Resources.Common.Usage_Port +
                Resources.Common.Usage_PhysicalPath +
                Resources.Common.Usage_VirtualPath +
                Resources.Common.Usage_Example +
                Resources.Common.Usage_Advice, MessageBoxIcon.Asterisk);
        }
        #endregion

        #region Event Handlers
        static void Application_ThreadException(object sender, ThreadExceptionEventArgs e)
        {
            MessageBox.Show(e.Exception.ToString(), "Unexpected Error", MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
        #endregion

        #region ShowMessage
        /// <summary>
        /// Shows the given message in a message box w/ the Hand icon.
        /// </summary>
        /// <param name="msg">Message to display.</param>
        internal static void ShowMessage(string msg)
        {
            if (Thread.CurrentThread.CurrentUICulture.TextInfo.IsRightToLeft)
            {
                MessageBox.Show(msg, Resources.Common.ApplicationName, MessageBoxButtons.OK, MessageBoxIcon.Hand, MessageBoxDefaultButton.Button1, MessageBoxOptions.RtlReading);
            }
            else
            {
                MessageBox.Show(msg, Resources.Common.ApplicationName, MessageBoxButtons.OK, MessageBoxIcon.Hand);
            }
        }

        /// <summary>
        /// Shows the given message in a message box w/ the given icon.
        /// </summary>
        /// <param name="msg">Message to display.</param>
        /// <param name="icon">Icon to display.</param>
        internal static void ShowMessage(string msg, MessageBoxIcon icon)
        {
            if (Thread.CurrentThread.CurrentUICulture.TextInfo.IsRightToLeft)
            {
                MessageBox.Show(msg, Resources.Common.ApplicationName, MessageBoxButtons.OK, icon, MessageBoxDefaultButton.Button1, MessageBoxOptions.RtlReading);
            }
            else
            {
                MessageBox.Show(msg, Resources.Common.ApplicationName, MessageBoxButtons.OK, icon);
            }
        }
        #endregion
    }
}