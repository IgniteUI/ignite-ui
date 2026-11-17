using System.ComponentModel;

namespace Infragistics.Olap
{
    /// <summary>
    /// Base implementation of view model providing implementation for INotifyPropertyChanged
    /// </summary>
    public class ViewModelBase : INotifyPropertyChanged
    {
        #region INotifyPropertyChanged Members

        /// <summary>
        /// Occurs when a property value changes.
        /// </summary>
        public event PropertyChangedEventHandler PropertyChanged;

        #endregion

        #region OnPropertyChanged

        /// <summary>
        /// Invoked whenever the effective value of any property on this <see cref="ViewModelBase"/> has been updated. The specific dependency property that changed is reported in the event data.
        /// </summary>
        /// <param name="propertyName"></param>
        protected void OnPropertyChanged(string propertyName)
        {
            PropertyChangedEventHandler handler = this.PropertyChanged;
            if (handler != null)
            {
                handler(this, new PropertyChangedEventArgs(propertyName));
            }
        }

        #endregion // OnPropertyChanged
    }
}
