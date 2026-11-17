using System;

namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Event arguments for 
    /// </summary>
    public class InitXmlaMethodEventArgs : EventArgs
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="InitXmlaMethodEventArgs"/> class.
        /// </summary>
        /// <param name="method">The constructed <see cref="IXmlaSoapMethod"/>.</param>
        public InitXmlaMethodEventArgs(IXmlaSoapMethod method)
        {
            this.SoapMethod = method;
        }
        
        /// <summary>
        /// Gets the constructed <see cref="IXmlaSoapMethod"/>.
        /// </summary>
        public IXmlaSoapMethod SoapMethod
        {
            get; 
            private set;
        }
    }
}
