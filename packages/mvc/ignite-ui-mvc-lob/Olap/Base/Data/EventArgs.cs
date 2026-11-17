using System;
using System.ComponentModel;

namespace Infragistics.Olap.Core
{

#if TINYCLR
    using System.IGLinq;
#else

#endif

    /// <summary>
    /// Event arguments for <see cref="PositionResolver{TKey,TSortKey}.GetPositionIndexCompleted"/> event.
    /// </summary>
    public class GetPositionIndexCompletedEventArgs : AsyncCompletedEventArgs
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="GetPositionIndexCompletedEventArgs"/> class.
        /// </summary>
        /// <param name="positionIndex">Index of the position.</param>
        /// <param name="error">Any error that occured during the asynchronous operation.</param>
        /// <param name="cancelled">A value that indicates wheter the asynchronous operation was canceled.</param>
        /// <param name="userState">User supplied state object.</param>
        public GetPositionIndexCompletedEventArgs(int positionIndex, Exception error, bool cancelled, object userState) :
            base(error, cancelled, userState)
        {
            this.PositionIndex = positionIndex;
        }

        /// <summary>
        /// Gets the index of the tuple.
        /// </summary>
        public int PositionIndex
        {
            get;
            private set;
        }
    }
}