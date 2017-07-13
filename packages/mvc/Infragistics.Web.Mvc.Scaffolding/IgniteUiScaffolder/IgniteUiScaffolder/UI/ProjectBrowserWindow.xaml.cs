namespace IgniteUiScaffolder.UI
{
    using System.Windows;

    using IgniteUiScaffolder.ViewModels;

    public partial class ProjectBrowserWindow : Window
    {
        public ProjectBrowserWindow()
        {
            this.InitializeComponent();
        }
        
        private void CancelButtonOnClickClose(object sender, RoutedEventArgs e)
        {
            this.Close();
        }
    }
}
