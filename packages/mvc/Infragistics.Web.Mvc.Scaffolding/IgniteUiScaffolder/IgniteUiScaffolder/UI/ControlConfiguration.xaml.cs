namespace IgniteUiScaffolder.UI
{
    using System.Windows.Controls;

    using IgniteUiScaffolder.Models;
    using IgniteUiScaffolder.ViewModels;

    using Infragistics.Controls.Menus;

    /// <summary>
    /// Interaction logic for ControlConfiguration.xaml
    /// </summary>
    public partial class ControlConfiguration : UserControl
    {
        public ControlConfiguration()
        {
            InitializeComponent();
            
            this.DataContext = new ControlConfigurationViewModel();
        }

        private void XamDataTree_OnInitializeNode(object sender, InitializeNodeEventArgs e)
        {
            e.Node.IsExpanded = true;
        }

        private void XamDataTree_OnSelectedNodesCollectionChanged(object sender, NodeSelectionEventArgs e)
        {
            var controlModel = e.CurrentSelectedNodes[0].Data as ControlModel;

            if (controlModel == null)
            {
                return;
            }

            //TODO remove hardcore for future
            this.SelectedControlContentControl.Content = new GridConfiguration();
        }
    }
}
