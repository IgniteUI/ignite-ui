using System;
using System.ComponentModel;
using System.Linq;
using System.Threading;
using Infragistics.Olap.Data.Xmla;

namespace Infragistics.Olap.Xmla
{
    internal class XmlaDataSourceSnapshot : DataSourceSnapshot
    {
        #region Save
        protected override void GetDataSourceSpecificProperties(DataSourceBase dataSource)
        {
            DatabaseUniqueName = ((XmlaDataSource)dataSource).Database.UniqueName;
        }

        protected override void GetDataSourceType()
        {
            DataSourceType = DataSourceType.Xmla;
        }
        #endregion

        #region Restore
        protected override void RestoreDataSourceSpecificProperties(RunWorkerCompletedEventHandler continuation)
        {
            var waitDatabasesWorker = GetWaitDatabasesWorker();
            waitDatabasesWorker.RunWorkerCompleted += (s, e) => RestoreDatabase(continuation);
            waitDatabasesWorker.RunWorkerAsync();
        }

        private void RestoreDatabase(RunWorkerCompletedEventHandler continuation)
        {
            if (string.IsNullOrEmpty(DatabaseUniqueName))
            {
                RestoreCube(continuation);
            }
            else
            {
                var databaseWorker = GetDatabaseRestoreWorker();
                databaseWorker.RunWorkerCompleted += (s, e) => RestoreCube(continuation);
                databaseWorker.RunWorkerAsync();
            }
        }

        private void RestoreCube(RunWorkerCompletedEventHandler continuation)
        {
            if ((datasource.Cube == null && !string.IsNullOrWhiteSpace(this.CubeUniqueName))
                || (datasource.Cube != null && datasource.Cube.UniqueName != this.CubeUniqueName))
            {
                var cubeWorker = GetCubeRestoreWorker();
                cubeWorker.RunWorkerCompleted += continuation;
                cubeWorker.RunWorkerAsync();
            }
            else
            {
                continuation.Invoke(null, null);
            }
        }

        // the returned worker verifies that the ServerUri is set and that the databases are still null
        private BackgroundWorker GetWaitDatabasesWorker()
        {
            var xmlaDataSource = (XmlaDataSource)datasource;
            BackgroundWorker waitDataBasesWorker = new BackgroundWorker();
            waitDataBasesWorker.DoWork += (s, e) =>
            {
                ManualResetEvent mre = null;

                if (((IOlapConnectionSettings)xmlaDataSource.ConnectionSettings).HasConnectionSettings)
                {
                    if (xmlaDataSource.Databases == null)
                    {
                        PropertyChangedEventHandler dataSourcePropertyChanged = null;
                        dataSourcePropertyChanged = (s1, e1) =>
                        {
                            if (e1.PropertyName == "Databases")
                            {
                                mre.Set();
                                datasource.PropertyChanged -= dataSourcePropertyChanged;
                            }
                        };

                        datasource.PropertyChanged += dataSourcePropertyChanged;
                        mre = new ManualResetEvent(false);
                    }
                }
                else
                {
                    restoreErrors.AppendLine(GetResourceStringValueByKey("ServerUriNotSet"));
                }

                if (mre != null)
                {
                    mre.WaitOne();
                }
            };
            return waitDataBasesWorker;
        }

        private BackgroundWorker GetDatabaseRestoreWorker()
        {
            var xmlaDataSource = (XmlaDataSource)datasource;
            BackgroundWorker databaseWorker = new BackgroundWorker();
            databaseWorker.WorkerReportsProgress = true;
            databaseWorker.DoWork += (s, e) =>
            {
                if (string.IsNullOrEmpty(DatabaseUniqueName))
                {
                    return;
                }
                ManualResetEvent mre = null;
                //var databasesPropertyInfo = datasource.GetType().GetProperty("Databases");
                //var databasePropertyInfo = datasource.GetType().GetProperty("Database");

                //if (databasesPropertyInfo == null || databasePropertyInfo == null)
                //{
                //    restoreErrors.AppendLine(string.Format(GetResourceStringValueByKey("DatabaseRestoreFailed"), DatabaseUniqueName));
                //    return;
                //}
                //var databases = databasesPropertyInfo.GetValue(datasource, null) as IEnumerable<IOlapElement>;
                //var currentDatabase = databasePropertyInfo.GetValue(datasource, null) as IOlapElement;
                if (xmlaDataSource.Database == null || xmlaDataSource.Database.UniqueName != this.DatabaseUniqueName)
                {
                    EventHandler<LoadCubesCompletedEventArgs> loadCubesCompleted = null;
                    loadCubesCompleted = (s1, e1) =>
                    {
                        datasource.LoadCubesCompleted -= loadCubesCompleted;
                        mre.Set();
                    };
                    try
                    {
                        var database = xmlaDataSource.Databases.First(element => element.UniqueName == this.DatabaseUniqueName);
                        databaseWorker.ReportProgress(100, database);
                        datasource.LoadCubesCompleted += loadCubesCompleted;
                        mre = new ManualResetEvent(false);
                    }
                    catch (Exception ex)
                    {
                        restoreErrors.AppendLine(ex.Message);
                    }
                }
                if (mre != null)
                {
                    mre.WaitOne();
                }
            };

            databaseWorker.ProgressChanged += (s, e) => xmlaDataSource.Database = (IDatabase) e.UserState;
            return databaseWorker;
        }

        private BackgroundWorker GetCubeRestoreWorker()
        {
            ManualResetEvent mre = null;
            BackgroundWorker cubeWorker = new BackgroundWorker();
            cubeWorker.WorkerReportsProgress = true;
            cubeWorker.DoWork += (s, e) =>
            {
                mre = new ManualResetEvent(false);
                EventHandler<AsyncCompletedEventArgs> loadMeasureGroupsCompleted = null;
                loadMeasureGroupsCompleted = (s1, e1) =>
                {
                    datasource.LoadMeasureGroupsCompleted -= loadMeasureGroupsCompleted;
                    if (mre != null)
                    {
                        mre.Set();
                    }
                };

                datasource.LoadMeasureGroupsCompleted += loadMeasureGroupsCompleted;
                cubeWorker.ReportProgress(100);
                if (mre != null)
                {
                    mre.WaitOne();
                }
            };

            cubeWorker.ProgressChanged += (s, e) =>
            {
                var cube = datasource.Cubes[CubeUniqueName];
                if (cube == null)// || datasource.Cube.Dimensions.Count > 0)
                {
                    mre.Set();
                    mre = null;
                    restoreErrors.AppendLine(string.Format(GetResourceStringValueByKey("CubeNotFound"), CubeUniqueName));
                }
                else
                {
                    datasource.Cube = cube;
                    if (((Data.Base.Cube)datasource.Cube).MeasureGroupsLoaded)
                    {
                        mre.Set();
                        mre = null;
                    }
                }
            };
            return cubeWorker;
        }
        #endregion

        #region StringResourcesMethods

        protected internal override string GetResourceStringValueByKey(string key)
        {
            string resourceStringValue = SR.GetString(key);

            if (string.IsNullOrEmpty(resourceStringValue))
            {
                resourceStringValue = base.GetResourceStringValueByKey(key);
            }

            return resourceStringValue;
        }

        #endregion //StringResourcesMethods
    }
}
