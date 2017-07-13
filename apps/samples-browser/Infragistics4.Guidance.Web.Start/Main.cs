using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Drawing;
using System.Text;
using System.Windows.Forms;
using Microsoft.VisualStudio.WebHost;
using System.Net;
using System.Net.Sockets;

namespace Infragistics4.Guidance.Web.Start
{
    /// <summary>
    /// Form to manage a web dev server.
    /// </summary>
    public partial class Main : Form
    {
        #region Constructors
        /// <summary>
        /// Creates the form with the given server info.
        /// </summary>
        /// <param name="port">Port</param>
        /// <param name="virtualPath">Virtual Path</param>
        /// <param name="physicalPath">Physical Path</param>
        public Main(int port, string virtualPath, string physicalPath)
        {
            InitializeComponent();
            if (port == Program.ANY_AVAILABLE_PORT_NUMBER)
            {
                try // to find the first available port between 1024 and 5000
                {
                    int tryPort = 1024; // starting at 1024
                    // while we haven't found a port and we're still in the target range
                    while (port == Program.ANY_AVAILABLE_PORT_NUMBER && tryPort < 5001)
                    {
                        // create a socket
                        using (Socket s = new Socket(AddressFamily.InterNetwork, SocketType.Stream, ProtocolType.Tcp))
                        {
                            s.ExclusiveAddressUse = true;
                            try
                            {
                                // try to bind to the localhost using the current port to try
                                s.Bind(new IPEndPoint(IPAddress.Loopback, tryPort)); // will throw exception if not available
                                port = tryPort; // no exception means the port is available
                            }
                            catch { } // ignore 
                            finally { tryPort++; } // move on
                        }
                    }
                }
                catch (Exception ex)
                {
                    System.Diagnostics.Debug.Write(ex.ToString());
                    port = 8080; // try this to ensure it isn't 0
                }

            }
            this.PortInfo.Text = port.ToString();
            this.VirtualPathInfo.Text = virtualPath;
            this.PhysicalPathInfo.Text = physicalPath;
            this.EnsureHidden();
        }
        #endregion

        #region Fields & Properties
        private Server _Server;
        /// <summary>
        /// The server instance for this form.
        /// </summary>
        internal Server Server
        {
            get 
            {
                if (this._Server == null)
                {
                    this._Server = new Server(Parse.To<int>(this.PortInfo.Text), this.VirtualPathInfo.Text.Trim(), this.PhysicalPathInfo.Text.Trim());
                }
                return this._Server; 
            }
            private set { this._Server = value; }
        }
        #endregion

        #region Events
        /// <summary>
        /// Occurs when the server is started.
        /// </summary>
        public event EventHandler ServerStarted;

        /// <summary>
        /// Occurs when the server is stopped.
        /// </summary>
        public event EventHandler ServerStopped;
        #endregion

        #region Methods
        /// <summary>
        /// Start the server.
        /// </summary>
        /// <param name="autoOpen">Specifies whether or not to automatically open a browser to the given path.</param>
        public void Start(bool autoOpen)
        {
            try
            {
                this.Server.Start();
                this.OnServerStarted();
                if (autoOpen) // try to open, just in case the server is already started
                    this.Open();
            }
            catch (System.Net.Sockets.SocketException exception)
            {
                Program.ShowMessage(string.Format(Resources.Common.CouldNotStartServer,
                    new object[] { this.PortInfo.Text, exception.Message }), MessageBoxIcon.Asterisk);
                if (autoOpen) // try to open, just in case the server is already started
                    this.Open();
            }
            catch (System.Exception exception)
            {
                Program.ShowMessage(string.Format(Resources.Common.CouldNotStartServer,
                    new object[] { this.PortInfo.Text, exception.Message }), MessageBoxIcon.Error);
            }
        }

        void OnServerStarted()
        {
            this.ToggleEnabled(true);
            if (this.ServerStarted != null)
                this.ServerStarted(this, new EventArgs());
        }

        /// <summary>
        /// Stop the server.
        /// </summary>
        public void Stop()
        {
            this.Server.Stop();
            this.Server = null;
            this.OnServerStopped();
        }

        void OnServerStopped()
        {
            this.ToggleEnabled(false);
            if (this.ServerStopped != null)
                this.ServerStopped(this, new EventArgs());
        }

        void ToggleEnabled(bool started)
        {
            // toggle start related commands
            this.StartButton.Enabled = !started;
            this.startToolStripMenuItem.Enabled = !started;
            this.BrowseButton.Enabled = !started;

            // toggle text boxes
            this.PortInfo.ReadOnly = started;
            this.PhysicalPathInfo.ReadOnly = started;
            this.VirtualPathInfo.ReadOnly = started;

            // set link
            this.LinkInfo.Text = string.Format("http://localhost:{0}{1}", this.PortInfo.Text, this.VirtualPathInfo.Text);
            this.LinkInfo.Enabled = started;

            // toggle stop related commands
            this.stopToolStripMenuItem.Enabled = started;
            this.StopButton.Enabled = started;
            this.openInBrowserToolStripMenuItem.Enabled = started;
        }

        /// <summary>
        /// Open the default browser to the server.
        /// </summary>
        public void Open()
        {
            if (this.LinkInfo.Text.Trim().Length > 0)
                System.Diagnostics.Process.Start(this.LinkInfo.Text);
        }

        /// <summary>
        /// Restores the form to visible state.
        /// </summary>
        public void Restore()
        {
            this.Show();
            this.WindowState = FormWindowState.Normal;
        }

        void EnsureHidden()
        {
            if (this.WindowState == FormWindowState.Minimized)
                this.Hide();
        }
        #endregion 

        #region Event Handlers
        private void StartButton_Click(object sender, EventArgs e)
        {
            this.Start(false);
        }

        private void stopButton_Click(object sender, EventArgs e)
        {
            this.Stop();
        }

        private void OpenButton_Click(object sender, EventArgs e)
        {
            this.Open();
        }

        private void ShowMainForm_Click(object sender, EventArgs e)
        {
            this.Restore();
        }

        private void startToolStripMenuItem_Click(object sender, EventArgs e)
        {
            this.Start(false);
        }

        private void stopToolStripMenuItem_Click(object sender, EventArgs e)
        {
            this.Stop();
        }

        private void openInBrowserToolStripMenuItem_Click(object sender, EventArgs e)
        {
            this.Open();
        }

        private void SysTrayMenu_DoubleClick(object sender, EventArgs e)
        {
            this.Open();
        }

        private void Main_Resize(object sender, EventArgs e)
        {
            this.EnsureHidden();
        }

        private void exitToolStripMenuItem_Click(object sender, EventArgs e)
        {
            Application.Exit();
        }

        private void BrowseButton_Click(object sender, EventArgs e)
        {
            if (this.PhysicalPathInfo.Text != string.Empty && System.IO.Directory.Exists(this.PhysicalPathInfo.Text))
                this.FolderBrowser.SelectedPath = this.PhysicalPathInfo.Text;
            if (this.FolderBrowser.ShowDialog() == DialogResult.OK)
                this.PhysicalPathInfo.Text = this.FolderBrowser.SelectedPath;
        }

        private void LinkInfo_LinkClicked(object sender, LinkLabelLinkClickedEventArgs e)
        {
            this.Open();
        }
        #endregion
    }
}