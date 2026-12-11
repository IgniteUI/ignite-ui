using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Reflection;
using System.Reflection.Emit;

namespace Infragistics.Olap
{
    /// <summary>
    /// Event arguments for the <see cref="CommonStateNotifier&lt;TState&gt;.OnNotify"/> event.
    /// </summary>
    /// <typeparam name="TState">The type of the State</typeparam>
    public class CommonStateNotifierEventArgs<TState> : EventArgs
    {
        /// <summary>
        /// Default constructor.
        /// </summary>
        /// <param name="state">Value for the <see cref="State"/> property.</param>
        public CommonStateNotifierEventArgs(TState state)
        {
            this.State = state;
        }

        /// <summary>
        /// The state of the <see cref="CommonStateNotifier&lt;TState&gt;"/>.
        /// </summary>
        public TState State { get; private set; }
    }

    /// <summary>
    /// A class used to communicate the changes to a common state to multiple participants.
    /// </summary>
    /// <typeparam name="TState">The type of the State</typeparam>
    public class CommonStateNotifier<TState>
    {
        /// <summary>
        /// Default constructor.
        /// </summary>
        public CommonStateNotifier()
        {
        }

        /// <summary>
        /// Constructor initializing the <see cref="CommonStateNotifier&lt;TState&gt;"/> with a initial state.
        /// </summary>
        /// <param name="state">Value for the <see cref="State"/> property.</param>
        public CommonStateNotifier(TState state)
        {
            this.State = state;
        }

        /// <summary>
        /// Notifies all <see cref="CommonStateNotifier&lt;TState&gt;.OnNotify"/> listeners.
        /// </summary>
        /// <param name="sender">The sender of the notification.</param>
        public void Notify(object sender)
        {
            if (OnNotify != null)
            {
                OnNotify(sender, new CommonStateNotifierEventArgs<TState>(this.State));
            }
        }

        /// <summary>
        /// Raised when <see cref="Notify(object)"/> is called on the notifier. 
        /// Should be used to indicate a change in the State.
        /// </summary>
        public event EventHandler<CommonStateNotifierEventArgs<TState>> OnNotify;

        /// <summary>
        /// The common state for all participants.
        /// </summary>
        public TState State { get; set; }
    }
}
