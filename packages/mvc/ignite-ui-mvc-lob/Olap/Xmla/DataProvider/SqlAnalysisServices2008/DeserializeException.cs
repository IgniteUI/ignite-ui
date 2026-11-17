using System;
using System.Globalization;

namespace Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008
{
    /// <summary>
    /// An exception that is thrown when a problem with deserialization is happen
    /// </summary>
    public class DeserializeException : Exception
    {
        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="DeserializeException"/> class.
        /// </summary>
        public DeserializeException()
        {
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="DeserializeException"/> class.
        /// </summary>
        /// <param name="message">The error message that explains the reason for the exception.</param>
        public DeserializeException(string message)
            : base(string.Format(CultureInfo.CurrentCulture, message))
        {
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="DeserializeException"/> class.
        /// </summary>
        /// <param name="message">The error message that explains the reason for the exception.</param>
        /// <param name="innerException">The exception that is the cause of the current exception, or a null reference (Nothing in Visual Basic) if no inner exception is specified.</param>
        public DeserializeException(string message, Exception innerException)
            : base(message, innerException)
        {
        }

        #endregion // Constructors
    }
}
