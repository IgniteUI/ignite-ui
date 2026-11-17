namespace IgniteUiScaffolder.UI
{
    using System.Windows;
    using System.Windows.Controls;

    using IgniteUiScaffolder.ViewModels;

    using Infragistics.Windows.Controls;

    public partial class ScaffoldItemConfigurationWindow : Window
    {
        private ScaffoldItemConfigurationViewModel viewModel;

        public ScaffoldItemConfigurationWindow(ScaffoldItemConfigurationViewModel viewModel)
        {
            this.InitializeComponent();
            this.viewModel = viewModel;
            this.DataContext = viewModel;
        }

        private void NextButtonOnClickMoveConfigurationNext(object sender, RoutedEventArgs e)
        {
            this.MoveNextStep();
        }

        private void MoveNextStep()
        {
            this.BackButton.Visibility = Visibility.Visible;
            this.NextButton.Visibility = Visibility.Hidden;
            this.AddButton.Visibility = Visibility.Visible;
        }

        private void AddButtonOnClickAddItem(object sender, RoutedEventArgs e)
        {
            this.DialogResult = true;
        }

        private void CancelButtonOnClickClose(object sender, RoutedEventArgs e)
        {
            this.Close();
        }

        private void BackButtonOnClickMoveConfigurationPrevious(object sender, RoutedEventArgs e)
        {
            this.MovePreviousStep();
        }

        private void MovePreviousStep()
        {
            this.BackButton.Visibility = Visibility.Hidden;
            this.NextButton.Visibility = Visibility.Visible;
            this.AddButton.Visibility = Visibility.Hidden;
        }

        private void Selector_OnSelectionChanged(object sender, SelectionChangedEventArgs e)
        {
            var selectedIndex = (sender as XamTabControl).SelectedIndex;

            switch (selectedIndex)
            {
                case 0:
                    this.MovePreviousStep();
                    break;
                case 1:
                    this.MoveNextStep();
                    break;
                default:
                    break;
            }
        }
    }
}
