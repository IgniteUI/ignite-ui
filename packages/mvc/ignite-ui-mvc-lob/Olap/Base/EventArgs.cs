using System;
using System.ComponentModel;
using Infragistics.Olap.Data;

namespace Infragistics.Olap
{
    /// <summary>
    /// Provides data for the ExecuteCommandCompleted event.
    /// </summary>
    public class ExecuteCommandCompletedEventArgs : AsyncCompletedEventArgs
    {
        private readonly IResult _result;

        /// <summary>
        /// Initializes a new instance of the <see cref="ExecuteCommandCompletedEventArgs"/> class.
        /// </summary>
        /// <param name="result">The result of executed async operation.</param>
        /// <param name="exception">Any error that occurred during the asynchronous operation.</param>
        /// <param name="canceled">A value that indicates whether the asynchronous operation was canceled.</param>
        /// <param name="userState">The optional user-supplied state object that is used to identify the task that raised the MethodNameCompleted event.</param>
        public ExecuteCommandCompletedEventArgs(IResult result, Exception exception, bool canceled, object userState) :
            base(exception, canceled, userState)
        {
            this._result = result;
        }

        /// <summary>
        /// Gets the current <see cref="IResult"/> object instance.
        /// </summary>
        public IResult Result
        {
            get
            {
                //this.RaiseExceptionIfNecessary();
                return this._result;
            }
        }
    }

    /// <summary>
    /// Provides data for the DiscoverCommandCompleted event.
    /// </summary>
    public class DiscoverCommandCompletedEventArgs : AsyncCompletedEventArgs
    {
        private readonly IResult _result;

        /// <summary>
        /// Initializes a new instance of the <see cref="DiscoverCommandCompletedEventArgs"/> class.
        /// </summary>
        /// <param name="result">The result of executed async operation.</param>
        /// <param name="exception">Any error that occurred during the asynchronous operation.</param>
        /// <param name="canceled">A value that indicates whether the asynchronous operation was canceled.</param>
        /// <param name="userState">The optional user-supplied state object that is used to identify the task that raised the MethodNameCompleted event.</param>
        public DiscoverCommandCompletedEventArgs(IResult result, Exception exception, bool canceled, object userState) :
            base(exception, canceled, userState)
        {
            this._result = result;
        }

        /// <summary>
        /// Gets the current <see cref="IResult"/> object instance.
        /// </summary>
        public IResult Result
        {
            get
            {
                this.RaiseExceptionIfNecessary();
                return this._result;
            }
        }
    }

    /// <summary>
    /// Provides data for the LoadSchemaCompleted event.
    /// </summary>
    public class LoadSchemaCompletedEventArgs : AsyncCompletedEventArgs
    {
        private readonly ISchema _schema;

        /// <summary>
        /// Initializes a new instance of the <see cref="LoadSchemaCompletedEventArgs"/> class.
        /// </summary>
        /// <param name="schema">The schema for the olap data.</param>
        /// <param name="exception">Any error that occurred during the asynchronous operation.</param>
        /// <param name="canceled">A value that indicates whether the asynchronous operation was canceled.</param>
        /// <param name="userState">The optional user-supplied state object that is used to identify the task that raised the MethodNameCompleted event.</param>
        public LoadSchemaCompletedEventArgs(ISchema schema, Exception exception, bool canceled, object userState) :
            base(exception, canceled, userState)
        {
            this._schema = schema;
        }

        /// <summary>
        /// Gets current <see cref="ISchema"/> object instance.
        /// </summary>
        public ISchema Result
        {
            get
            {
                this.RaiseExceptionIfNecessary();
                return this._schema;
            }
        }
    }

    /// <summary>
    /// Provides data for the <see cref="IDataProvider.LoadCubesCompleted"/> event.
    /// </summary>
    public class LoadCubesCompletedEventArgs : AsyncCompletedEventArgs
    {
        private readonly ISchema _schema;

        /// <summary>
        /// Initializes a new instance of the <see cref="LoadCubesCompletedEventArgs"/> class.
        /// </summary>
        /// <param name="schema">The schema for the olap data.</param>
        /// <param name="exception">Any error that occurred during the asynchronous operation.</param>
        /// <param name="canceled">A value that indicates whether the asynchronous operation was canceled.</param>
        /// <param name="userState">The optional user-supplied state object that is used to identify the task that raised the MethodNameCompleted event.</param>
        public LoadCubesCompletedEventArgs(ISchema schema, Exception exception, bool canceled, object userState) :
            base(exception, canceled, userState)
        {
            this._schema = schema;
        }

        /// <summary>
        /// Gets current <see cref="ISchema"/> object instance.
        /// </summary>
        public ISchema Result
        {
            get
            {
                this.RaiseExceptionIfNecessary();
                return this._schema;
            }
        }
    }

    /// <summary>
    /// Provides data specific to <see cref="IOlapViewModel.ResultChanged"/> event.
    /// </summary>
    public class ResultChangedEventArgs : AsyncCompletedEventArgs
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="ResultChangedEventArgs"/> class.
        /// </summary>
        /// <param name="result">The result.</param>
        /// <param name="sourceState">The data source state related to this result.</param>
        /// <param name="error">Any error that occured during the asynchronous operation.</param>
        /// <param name="cancelled">A value that indicates wheter the asynchronous operation was canceled.</param>
        /// <param name="userState">User supplied state object.</param>
        public ResultChangedEventArgs(IResult result, DataSourceBase.DataSourceState sourceState, Exception error, bool cancelled, object userState) :
            base(error, cancelled, userState)
        {
            this.Result = result;
            this.SourceState = sourceState;
        }

        /// <summary>
        /// Gets the data source state related to <see cref="Result"/>.
        /// </summary>
        public DataSourceBase.DataSourceState SourceState { get; private set; }

        /// <summary>
        /// Gets the result.
        /// </summary>
        public IResult Result { get; private set; }
    }

    /// <summary>
    /// Class for event arguments for <see cref="IChangeableDataProvider.DataProviderSourceChanged"/> event.
    /// </summary>
    public class DataProviderSourceChangedEventArgs : EventArgs
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="DataProviderSourceChangedEventArgs"/> class.
        /// </summary>
        /// <param name="changeInfo">The change info.</param>
        public DataProviderSourceChangedEventArgs(DataProviderSourceChangedInfo changeInfo)
        {
            this.ChangeInfo = changeInfo;
        }

        /// <summary>
        /// Gets the <see cref="DataProviderSourceChangedInfo"/> instance which describes the change.
        /// </summary>
        public DataProviderSourceChangedInfo ChangeInfo
        {
            get; private set;
        }
    }

    /// <summary>
    /// Event arguments for <see cref="IPivotDataSlicer.SlicerItemSelectionChanged"/> event.
    /// </summary>
    public class XamSlicerItemSelectionChangedEventArgs : EventArgs
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="XamSlicerItemSelectionChangedEventArgs"/> class.
        /// </summary>
        /// <param name="slicerItem">The slicer item which selection changes.</param>
        public XamSlicerItemSelectionChangedEventArgs(IPivotDataSlicerItem slicerItem)
        {
            this.SlicerItem = slicerItem;
        }

        /// <summary>
        /// Gets the slicer item which selection changes.
        /// </summary>
        /// <value>The slicer item.</value>
        public IPivotDataSlicerItem SlicerItem
        {
            get;
            private set;
        }
    }

    /// <summary>
    /// Event arguments for <see cref="DataSourceBase.MetadataTreeItemAdding"/> event.
    /// </summary>
    public class MetadataTreeEventArgs : CancelEventArgs
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="MetadataTreeEventArgs"/> class.
        /// </summary>
        /// <param name="hierarchicalItem">The hierarchical item.</param>
        public MetadataTreeEventArgs(HierarchicalItem hierarchicalItem)
        {
            this.Item = hierarchicalItem;
        }

        /// <summary>
        /// Gets the item to add.
        /// </summary>
        public HierarchicalItem Item { get; private set; }
    }

    /// <summary>
    /// Event arguments for <see cref="Infragistics.Olap.Data.DataSourceSnapshot.RestoreCompleted"/> event.
    /// </summary>
    public class DataSourceSnapshotRestoreCompletedEventArgs : EventArgs
    {
        /// <summary>
        /// Gets the time elapsed for restoring the snapshot.
        /// </summary>
        public TimeSpan RestoreTime { get; private set; }
        
        /// <summary>
        /// Gets the details on the errors that occured during the restore process.
        /// </summary>
        public string ErrorMessage { get; private set; }

        /// <summary>
        /// Initializes a new instance of the <see cref="DataSourceSnapshotRestoreCompletedEventArgs" /> class.
        /// </summary>
        /// <param name="restoreTime">The load time.</param>
        /// <param name="errorMessage"> A string containing details on the errors that occured during the restore process.</param>
        public DataSourceSnapshotRestoreCompletedEventArgs(TimeSpan restoreTime, string errorMessage)
        {
            RestoreTime = restoreTime;
            ErrorMessage = errorMessage;
        }
    }
}
