namespace Infragistics4.Guidance.Web.Start
{
    partial class Main
    {
        /// <summary>
        /// Required designer variable.
        /// </summary>
        private System.ComponentModel.IContainer components = null;

        /// <summary>
        /// Clean up any resources being used.
        /// </summary>
        /// <param name="disposing">true if managed resources should be disposed; otherwise, false.</param>
        protected override void Dispose(bool disposing)
        {
            if (disposing && (components != null))
            {
                components.Dispose();
            }
            base.Dispose(disposing);
        }

        #region Windows Form Designer generated code

        /// <summary>
        /// Required method for Designer support - do not modify
        /// the contents of this method with the code editor.
        /// </summary>
        private void InitializeComponent()
        {
            this.components = new System.ComponentModel.Container();
            System.ComponentModel.ComponentResourceManager resources = new System.ComponentModel.ComponentResourceManager(typeof(Main));
            this.VirtualPathLabel = new System.Windows.Forms.Label();
            this.PortLabel = new System.Windows.Forms.Label();
            this.PhysicalPathLabel = new System.Windows.Forms.Label();
            this.StopButton = new System.Windows.Forms.Button();
            this.StartButton = new System.Windows.Forms.Button();
            this.PortInfo = new System.Windows.Forms.TextBox();
            this.VirtualPathInfo = new System.Windows.Forms.TextBox();
            this.PhysicalPathInfo = new System.Windows.Forms.TextBox();
            this.SysTrayIcon = new System.Windows.Forms.NotifyIcon(this.components);
            this.SysTrayMenu = new System.Windows.Forms.ContextMenuStrip(this.components);
            this.ShowMainForm = new System.Windows.Forms.ToolStripMenuItem();
            this.startToolStripMenuItem = new System.Windows.Forms.ToolStripMenuItem();
            this.stopToolStripMenuItem = new System.Windows.Forms.ToolStripMenuItem();
            this.openInBrowserToolStripMenuItem = new System.Windows.Forms.ToolStripMenuItem();
            this.exitToolStripMenuItem = new System.Windows.Forms.ToolStripMenuItem();
            this.LinkInfo = new System.Windows.Forms.LinkLabel();
            this.label1 = new System.Windows.Forms.Label();
            this.FolderBrowser = new System.Windows.Forms.FolderBrowserDialog();
            this.BrowseButton = new System.Windows.Forms.Button();
            this.SysTrayMenu.SuspendLayout();
            this.SuspendLayout();
            // 
            // VirtualPathLabel
            // 
            resources.ApplyResources(this.VirtualPathLabel, "VirtualPathLabel");
            this.VirtualPathLabel.Name = "VirtualPathLabel";
            // 
            // PortLabel
            // 
            resources.ApplyResources(this.PortLabel, "PortLabel");
            this.PortLabel.Name = "PortLabel";
            // 
            // PhysicalPathLabel
            // 
            resources.ApplyResources(this.PhysicalPathLabel, "PhysicalPathLabel");
            this.PhysicalPathLabel.Name = "PhysicalPathLabel";
            // 
            // StopButton
            // 
            resources.ApplyResources(this.StopButton, "StopButton");
            this.StopButton.Name = "StopButton";
            this.StopButton.UseVisualStyleBackColor = true;
            this.StopButton.Click += new System.EventHandler(this.stopButton_Click);
            // 
            // StartButton
            // 
            resources.ApplyResources(this.StartButton, "StartButton");
            this.StartButton.Name = "StartButton";
            this.StartButton.UseVisualStyleBackColor = true;
            this.StartButton.Click += new System.EventHandler(this.StartButton_Click);
            // 
            // PortInfo
            // 
            resources.ApplyResources(this.PortInfo, "PortInfo");
            this.PortInfo.Name = "PortInfo";
            // 
            // VirtualPathInfo
            // 
            resources.ApplyResources(this.VirtualPathInfo, "VirtualPathInfo");
            this.VirtualPathInfo.Name = "VirtualPathInfo";
            // 
            // PhysicalPathInfo
            // 
            resources.ApplyResources(this.PhysicalPathInfo, "PhysicalPathInfo");
            this.PhysicalPathInfo.Name = "PhysicalPathInfo";
            // 
            // SysTrayIcon
            // 
            this.SysTrayIcon.BalloonTipIcon = System.Windows.Forms.ToolTipIcon.Info;
            resources.ApplyResources(this.SysTrayIcon, "SysTrayIcon");
            this.SysTrayIcon.ContextMenuStrip = this.SysTrayMenu;
            this.SysTrayIcon.DoubleClick += new System.EventHandler(this.SysTrayMenu_DoubleClick);
            // 
            // SysTrayMenu
            // 
            resources.ApplyResources(this.SysTrayMenu, "SysTrayMenu");
            this.SysTrayMenu.Items.AddRange(new System.Windows.Forms.ToolStripItem[] {
            this.ShowMainForm,
            this.startToolStripMenuItem,
            this.stopToolStripMenuItem,
            this.openInBrowserToolStripMenuItem,
            this.exitToolStripMenuItem});
            this.SysTrayMenu.Name = "SysTrayMenu";
            // 
            // ShowMainForm
            // 
            resources.ApplyResources(this.ShowMainForm, "ShowMainForm");
            this.ShowMainForm.Name = "ShowMainForm";
            this.ShowMainForm.Click += new System.EventHandler(this.ShowMainForm_Click);
            // 
            // startToolStripMenuItem
            // 
            resources.ApplyResources(this.startToolStripMenuItem, "startToolStripMenuItem");
            this.startToolStripMenuItem.Name = "startToolStripMenuItem";
            this.startToolStripMenuItem.Click += new System.EventHandler(this.startToolStripMenuItem_Click);
            // 
            // stopToolStripMenuItem
            // 
            resources.ApplyResources(this.stopToolStripMenuItem, "stopToolStripMenuItem");
            this.stopToolStripMenuItem.Name = "stopToolStripMenuItem";
            this.stopToolStripMenuItem.Click += new System.EventHandler(this.stopToolStripMenuItem_Click);
            // 
            // openInBrowserToolStripMenuItem
            // 
            resources.ApplyResources(this.openInBrowserToolStripMenuItem, "openInBrowserToolStripMenuItem");
            this.openInBrowserToolStripMenuItem.Name = "openInBrowserToolStripMenuItem";
            this.openInBrowserToolStripMenuItem.Click += new System.EventHandler(this.openInBrowserToolStripMenuItem_Click);
            // 
            // exitToolStripMenuItem
            // 
            resources.ApplyResources(this.exitToolStripMenuItem, "exitToolStripMenuItem");
            this.exitToolStripMenuItem.Name = "exitToolStripMenuItem";
            this.exitToolStripMenuItem.Click += new System.EventHandler(this.exitToolStripMenuItem_Click);
            // 
            // LinkInfo
            // 
            resources.ApplyResources(this.LinkInfo, "LinkInfo");
            this.LinkInfo.Name = "LinkInfo";
            this.LinkInfo.LinkClicked += new System.Windows.Forms.LinkLabelLinkClickedEventHandler(this.LinkInfo_LinkClicked);
            // 
            // label1
            // 
            resources.ApplyResources(this.label1, "label1");
            this.label1.Name = "label1";
            // 
            // FolderBrowser
            // 
            resources.ApplyResources(this.FolderBrowser, "FolderBrowser");
            // 
            // BrowseButton
            // 
            resources.ApplyResources(this.BrowseButton, "BrowseButton");
            this.BrowseButton.Name = "BrowseButton";
            this.BrowseButton.UseVisualStyleBackColor = true;
            this.BrowseButton.Click += new System.EventHandler(this.BrowseButton_Click);
            // 
            // Main
            // 
            resources.ApplyResources(this, "$this");
            this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
            this.Controls.Add(this.BrowseButton);
            this.Controls.Add(this.LinkInfo);
            this.Controls.Add(this.StartButton);
            this.Controls.Add(this.StopButton);
            this.Controls.Add(this.PhysicalPathInfo);
            this.Controls.Add(this.VirtualPathInfo);
            this.Controls.Add(this.PortInfo);
            this.Controls.Add(this.PortLabel);
            this.Controls.Add(this.label1);
            this.Controls.Add(this.PhysicalPathLabel);
            this.Controls.Add(this.VirtualPathLabel);
            this.MaximizeBox = false;
            this.Name = "Main";
            this.ShowInTaskbar = false;
            this.WindowState = System.Windows.Forms.FormWindowState.Minimized;
            this.Resize += new System.EventHandler(this.Main_Resize);
            this.SysTrayMenu.ResumeLayout(false);
            this.ResumeLayout(false);
            this.PerformLayout();

        }

        #endregion

        private System.Windows.Forms.Label VirtualPathLabel;
        private System.Windows.Forms.Label PortLabel;
        private System.Windows.Forms.Label PhysicalPathLabel;
        private System.Windows.Forms.Button StopButton;
        private System.Windows.Forms.Button StartButton;
        private System.Windows.Forms.TextBox PortInfo;
        private System.Windows.Forms.TextBox VirtualPathInfo;
        private System.Windows.Forms.TextBox PhysicalPathInfo;
        private System.Windows.Forms.NotifyIcon SysTrayIcon;
        private System.Windows.Forms.ContextMenuStrip SysTrayMenu;
        private System.Windows.Forms.ToolStripMenuItem ShowMainForm;
        private System.Windows.Forms.ToolStripMenuItem startToolStripMenuItem;
        private System.Windows.Forms.ToolStripMenuItem stopToolStripMenuItem;
        private System.Windows.Forms.ToolStripMenuItem openInBrowserToolStripMenuItem;
        private System.Windows.Forms.ToolStripMenuItem exitToolStripMenuItem;
        private System.Windows.Forms.LinkLabel LinkInfo;
        private System.Windows.Forms.Label label1;
        private System.Windows.Forms.FolderBrowserDialog FolderBrowser;
        private System.Windows.Forms.Button BrowseButton;
    }
}

