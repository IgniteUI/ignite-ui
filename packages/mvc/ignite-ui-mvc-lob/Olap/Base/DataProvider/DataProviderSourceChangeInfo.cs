using System.Collections.Generic;

namespace Infragistics.Olap.Data
{
    /// <summary>
    /// Provides an interface for non constant in time data providers.
    /// </summary>
    public class DataProviderSourceChangedInfo
    {
        /// <summary>
        /// Gets or sets the original result before change occurs.
        /// </summary>
        /// <value>The original result.</value>
        public IResult OriginalResult
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or sets the state of the user.
        /// </summary>
        /// <value>The state of the user.</value>
        public object UserState
        {
            get;
            protected set;
        }

        /// <summary>
        /// Gets or sets the list of the new added members.
        /// </summary>
        public IList<IMember> NewAddedMembers
        {
            get;
            protected set;
        }

        /// <summary>
        /// Gets or sets the list of the deleted members.
        /// </summary>
        public IList<IMember> DeletedMembers
        {
            get;
            protected set;
        }
    }
}