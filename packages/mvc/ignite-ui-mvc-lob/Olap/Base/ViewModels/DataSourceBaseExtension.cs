using System;
using System.IO;
using System.Windows;
using System.Windows.Threading;

namespace Infragistics.Olap
{

    #region Get/Restore Snapshot
    /// <summary>
    /// Provides extension methods for getting and restoring
    /// the current customizations of a <see cref="DataSourceBase"/> instance.
    /// </summary>
    public static class DataSourceBaseExtension
    {
        /// <summary>
        /// Saves the current customizations.
        /// </summary>
        /// <returns>The string representation of the customizations.</returns>
        public static string SaveCustomizations(this DataSourceBase dataSource)
        {
            // DD - 3/31/2017 - TFS234901
            // If we have deferred updates we need to do a refresh in order to make sure that we are saving the most up-to-date version of the grid.
            // Otherwise the resulting XML may have expanded rows/columns, which shouldn't exist and are there just because
            // we haven't updated the grid, before saving the xml.
            #region Commented Out
            //var snapshot = dataSource.GetEmptySnapshot();
            //snapshot.GetSnapshot(dataSource);
            //return snapshot.ToXmlString(); 
            #endregion

            if (dataSource.DeferredLayoutUpdate)
            {
                dataSource.RefreshGrid();
  
                var retVal = string.Empty;

                Action action = () => retVal = DataSourceBaseExtension.SaveCustomizationsImplementation(dataSource);
                Application.Current.Dispatcher.Invoke(action, DispatcherPriority.Background);

                return retVal;
            }

            return DataSourceBaseExtension.SaveCustomizationsImplementation(dataSource);
        }

        /// <summary>
        /// Saves the current customizations.
        /// </summary>
        /// <param name="stream">The stream to which the current customizations will be written.</param>
        public static void SaveCustomizations(this DataSourceBase dataSource, Stream stream)
        {
            // DD - 3/31/2017 - TFS234901
            // If we have deferred updates we need to do a refresh in order to make sure that we are saving the most up-to-date version of the grid.
            // Otherwise the resulting XML may have expanded rows/columns, which shouldn't exist and are there just because
            // we haven't updated the grid, before saving the xml.
            #region Commented Out
            //var snapshot = dataSource.GetEmptySnapshot();
            //snapshot.GetSnapshot(dataSource);
            //snapshot.ToXmlStream(stream);
            #endregion

            if (dataSource.DeferredLayoutUpdate)
            {
                dataSource.RefreshGrid();

                Action action = () => DataSourceBaseExtension.SaveCustomizationsImplementation(dataSource, stream);
                Application.Current.Dispatcher.Invoke(action, DispatcherPriority.Background);
            }

            DataSourceBaseExtension.SaveCustomizationsImplementation(dataSource, stream);
        }

        /// <summary>
        /// Loads the saved customizations to the <see cref="DataSourceBase"/> instance.
        /// </summary>
        /// <param name="savedCustomizations">A string that was returned by calling the <see cref="SaveCustomizations()"/>method.</param>
        public static void LoadCustomizations(this DataSourceBase dataSource, string savedCustomizations)
        {
            if (string.IsNullOrWhiteSpace(savedCustomizations))
            {
				// TFS 188138 - switching to an existing resource string
                throw new ArgumentException(SR.GetString("InvalidStringParameter"), "savedCustomizations");
            }
            var snapshot = dataSource.GetEmptySnapshot();
            snapshot.LoadXmlString(savedCustomizations);
            snapshot.BeginRestore(dataSource);
        }

        /// <summary>
        /// Loads the saved customizations to the <see cref="DataSourceBase"/> instance.        
        /// </summary>
        /// <param name="savedCustomizations">A string that was returned by calling the <see cref="SaveCustomizations()"/>method.</param>
        /// <param name="callback">Action to be invoked when the customizations are loaded. 
        /// The <c>string</c> parameter passed to the Action contains the load errors if such occured.</param>
        public static void LoadCustomizations(this DataSourceBase dataSource, string savedCustomizations, Action<string> callback)
        {
            if (string.IsNullOrWhiteSpace(savedCustomizations))
            {
                throw new ArgumentException(SR.GetString("InvalidStringParameter"), "savedCustomizations");
            }
            if (callback == null)
            {
                throw new ArgumentNullException("callback");
            }

            var snapshot = dataSource.GetEmptySnapshot();
            EventHandler<DataSourceSnapshotRestoreCompletedEventArgs> restoreCompleted = null;
            restoreCompleted = (s, e) =>
            {
                snapshot.RestoreCompleted -= restoreCompleted;
                callback.Invoke(e.ErrorMessage);
            };
            snapshot.RestoreCompleted += restoreCompleted;
            snapshot.LoadXmlString(savedCustomizations);
            snapshot.BeginRestore(dataSource);
        }

        /// <summary>
        /// Loads the saved customizations to the <see cref="DataSourceBase"/> instance.
        /// </summary>
        /// <param name="savedCustomizations">A stream that was returned by calling the <see cref="SaveCustomizations(Stream)"/>method.</param>
        public static void LoadCustomizations(this DataSourceBase dataSource, Stream savedCustomizations)
        {
            if (savedCustomizations == null || !savedCustomizations.CanRead || savedCustomizations.Length == 0)
            {
                throw new ArgumentException(SR.GetString("InvalidStreamParameter"), "savedCustomizations");
            }
            var snapshot = dataSource.GetEmptySnapshot();
            if (savedCustomizations.Position != 0)
            {
                savedCustomizations.Seek(0, SeekOrigin.Begin);
            }
            snapshot.LoadXmlStream(savedCustomizations);
            snapshot.BeginRestore(dataSource);
        }

        /// <summary>
        /// Loads the saved customizations to the <see cref="DataSourceBase"/> instance.
        /// </summary>
        /// <param name="savedCustomizations">A stream that was returned by calling the <see cref="SaveCustomizations(Stream)"/>method.</param>
        /// <param name="callback">Action to be invoked when the customizations are loaded. 
        /// The <c>string</c> parameter passed to the Action contains the load errors if such occured.</param>
        public static void LoadCustomizations(this DataSourceBase dataSource, Stream savedCustomizations, Action<string> callback)
        {
            if (savedCustomizations == null || !savedCustomizations.CanRead || savedCustomizations.Length == 0)
            {
                throw new ArgumentException(SR.GetString("InvalidStreamParameter"), "savedCustomizations");
            }
            if (callback == null)
            {
                throw new ArgumentNullException("callback");
            }
            var snapshot = dataSource.GetEmptySnapshot();
            EventHandler<DataSourceSnapshotRestoreCompletedEventArgs> restoreCompleted = null;
            restoreCompleted = (s, e) =>
            {
                snapshot.RestoreCompleted -= restoreCompleted;
                callback.Invoke(e.ErrorMessage);
            };

            if (savedCustomizations.Position != 0)
            {
                savedCustomizations.Seek(0, SeekOrigin.Begin);
            }
            snapshot.RestoreCompleted += restoreCompleted;
            snapshot.LoadXmlStream(savedCustomizations);
            snapshot.BeginRestore(dataSource);
        }

        private static string SaveCustomizationsImplementation(DataSourceBase dataSource)
        {
            var snapshot = dataSource.GetEmptySnapshot();
            snapshot.GetSnapshot(dataSource);
            return snapshot.ToXmlString();
        }

        private static void SaveCustomizationsImplementation(DataSourceBase dataSource, Stream stream)
        {
            var snapshot = dataSource.GetEmptySnapshot();
            snapshot.GetSnapshot(dataSource);
            snapshot.ToXmlStream(stream);
        }
    }
    #endregion
}
