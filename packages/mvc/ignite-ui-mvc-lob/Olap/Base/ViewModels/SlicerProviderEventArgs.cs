using System;
using System.Collections.Generic;
using System.ComponentModel;
using Infragistics.Olap.Data;

namespace Infragistics.Olap
{
    /// <summary>
    /// Provides an event arguments for <see cref="IPivotDataSlicerProvider.GetFilterSourcesCompleted"/> event.
    /// </summary>
    public class GetFilterSourcesCompletedEventArgs : AsyncCompletedEventArgs
    {
        private IEnumerable<IFilterSource> _result;

        /// <summary>
        /// Initializes a new instance of the <see cref="GetFilterSourcesCompletedEventArgs"/> class.
        /// </summary>
        /// <param name="result">The result of the asynchonous operation call.</param>
        /// <param name="error">Any error that occured during the asynchronous operation.</param>
        /// <param name="cancelled">A value that indicates whether the asynchronous operation was cancelled.</param>
        /// <param name="userState">An optional user-supplied state object.</param>
        public GetFilterSourcesCompletedEventArgs(IEnumerable<IFilterSource> result, Exception error, bool cancelled, object userState) :
            base(error, cancelled, userState)
        {
            this._result = result;
        }

        /// <summary>
        /// Gets the result of the asynchonous operation call.
        /// </summary>
        public IEnumerable<IFilterSource> Result
        {
            get
            {
                this.RaiseExceptionIfNecessary();
                return this._result;
            }
        }
    }
}
