
namespace Infragistics.Olap.Xmla
{
    using System.ComponentModel;

    /// <summary>
    /// Provides event arguments for completion of XMLA requests.
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class RequestCompletedEventArgs<T> : AsyncCompletedEventArgs where T : IXmlaMethodResult
    {
        private T _result;

        /// <summary>
        /// Initializes a new instance of the <see cref="RequestCompletedEventArgs{T}"/> class.
        /// </summary>
        /// <param name="result">The result.</param>
        /// <param name="exception">The exception.</param>
        /// <param name="cancelled">if set to <c>true</c> [cancelled].</param>
        /// <param name="userState">State of the user.</param>
        public RequestCompletedEventArgs(T result, System.Exception exception, bool cancelled, object userState) :
            base(exception, cancelled, userState)
        {
            this._result = result;
        }

        /// <summary>
        /// Gets the result.
        /// </summary>
        /// <value>The result.</value>
        public T Result
        {
            get
            {
                base.RaiseExceptionIfNecessary();
                return this._result;
            }
        }
    }
}