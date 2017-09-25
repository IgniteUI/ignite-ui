using System;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.Linq;
using Infragistics.Olap.Data;
using Infragistics.Olap.Data.Base;
using System.ComponentModel;

namespace Infragistics.Olap
{
    public class VisualAxis
    {
        #region Constructor

        public VisualAxis(IResultAxis resultAxis, Olap.ExecutionContext executionContext)
        {
            this.ResultAxis = resultAxis;
            this.ExecutionContext = executionContext;
        }

        #endregion
        
        #region Properties

        public Olap.ExecutionContext ExecutionContext
        {
            get;
            private set;
        }
        
        public IResultAxis ResultAxis
        {
            get;
            private set;
        }

        public VisualAxis OpositeAxis
        {
            get;
            internal set;
        }

        #endregion

        #region Methods

        #region Public Methods

        public void SwitchExecutionContext()
        {
            if (this.ExecutionContext == ExecutionContext.Rows)
            {
                this.ExecutionContext = ExecutionContext.Columns;
            }
            else
            {
                this.ExecutionContext = ExecutionContext.Rows;
            }
        }

        #endregion

        #region Private Methods



        #endregion

        #endregion
    }

    public class VisualResult
    {
        public VisualResult(IResultAxis rowsResultAxis, IResultAxis columnsResultAxis)
        {
            this.RowsAxis = new VisualAxis(rowsResultAxis, Olap.ExecutionContext.Rows);
            this.ColumnsAxis = new VisualAxis(columnsResultAxis, Olap.ExecutionContext.Columns);

            this.RowsAxis.OpositeAxis = this.ColumnsAxis;
            this.ColumnsAxis.OpositeAxis = this.RowsAxis;
        }

        public event EventHandler<VisualResultChangedEventArgs> VisualResultChanging;
        public event EventHandler<VisualResultChangedEventArgs> VisualResultChanged;

        #region Properties

        public VisualAxis RowsAxis
        {
            get;
            private set;
        }

        public VisualAxis ColumnsAxis
        {
            get;
            private set;
        }

        public bool IsBusy
        {
            get
            {
                return false;
            }
        }

        #endregion

        #region Methods

        #region Public Methods
        public void SwitchExecutionContext()
        {
            this.RowsAxis.SwitchExecutionContext();
            this.ColumnsAxis.SwitchExecutionContext();

            VisualAxis axis = this.RowsAxis;
            this.RowsAxis = this.ColumnsAxis;
            this.ColumnsAxis = axis;
        }

        #endregion

        #region Protected Methods

        protected virtual void OnVisualResultChanged(VisualResultChangedEventArgs args)
        {
        }

        #endregion

        #region Private Methods

        #endregion

        #endregion
    }

    public class VisualResultChangedEventArgs : CancelEventArgs
    {
    }

    public class UpdateVisualAxisCompletedEventArgs : AsyncCompletedEventArgs
    {
        public UpdateVisualAxisCompletedEventArgs(Olap.ExecutionContext executionContext, Exception error, bool cancelled, object userState) :
            base(error, cancelled, userState)
        {
            this.ExecutionContext = executionContext;
        }

        public Olap.ExecutionContext ExecutionContext
        {
            get;
            private set;
        }
    }
}