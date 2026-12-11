using System;
using System.Globalization;
using Infragistics.Olap.Xmla;

namespace Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008
{
    /// <summary>
    /// An <see cref="Exception"/> that is thrown when the element that is expected is missing.
    /// </summary>
    public class NullElementException : DeserializeException
    {
        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="NullElementException"/> class.
        /// </summary>
        public NullElementException()
            : base(string.Format(CultureInfo.CurrentCulture, XmlaResources.GetString(XmlaResources.NullElementExceptionStringConstant)))
        {
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="NullElementException"/> class.
        /// </summary>
        /// <param name="tagName">Name of the tag of the element that is expected.</param>
        public NullElementException(string tagName)
            : base(string.Format(CultureInfo.CurrentCulture, XmlaResources.GetString(XmlaResources.NullElementExceptionWithTagStringConstant), tagName))
        {
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="NullElementException"/> class.
        /// </summary>
        /// <param name="message">The error message that explains the reason for the exception.</param>
        /// <param name="innerException">The exception that is the cause of the current exception, or a null reference (Nothing in Visual Basic) if no inner exception is specified.</param>
        public NullElementException(string message, Exception innerException) : base(message, innerException)
        {
        }

        #endregion
    }
}
