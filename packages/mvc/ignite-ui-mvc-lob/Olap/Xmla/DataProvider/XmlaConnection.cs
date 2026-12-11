using System.Text;

namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Responsible for establish a connection to Xmla soap client
    /// </summary>
    public class XmlaConnection : IOlapConnection, Core.IXmlaConnection
    {
        #region Members

        private readonly IConnectionSettings _settings;

        #endregion // Members

        static XmlaConnection()
        {
            OlapComposition commandComposition = new OlapComposition();
            commandComposition.AddOlapPart<XmlaCommand>(typeof(XmlaConnection));
            commandComposition.AddOlapPart<XmlaConnection>();

            OlapContainer<XmlaCommand>.Instance.Register(typeof(XmlaConnection), commandComposition);
        }

        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="XmlaConnection"/> class.
        /// </summary>
        /// <param name="settings">The settings parameter should be of type <see cref="XmlaConnectionSettings"/>.</param>
        public XmlaConnection(IConnectionSettings settings)
        {
            this._settings = settings;
        }

        #endregion // Constructor

        #region Properties

        #region Public Properties

        #region ConnectionSettings

        /// <summary>
        /// Gets the connection settings that are needed for accessing the data source
        /// </summary>
        /// <value>The connection settings.</value>
        public IConnectionSettings ConnectionSettings
        {
            get { return this._settings; }
        }

        #endregion // ConnectionSettings

        #region Credentials
        /// <summary>
        /// Gets or sets the client credentials used for calls to XMLA service.
        /// </summary>
        public XmlaNetworkCredential Credentials
        {
            get;
            set;
        }

        #endregion // Credentials

        #endregion // Public Properties

        #region Protected Properties

        #region XmlaConnectionSettings
        protected internal XmlaConnectionSettings XmlaConnectionSettings
        {
            get
            {
                return this._settings as XmlaConnectionSettings;
            }
        }
        #endregion // XmlaConnectionSettings

        #endregion // Protected Properties

        #endregion // Properties

        #region Methods

        #region Internal Methods

        /// <summary>
        /// Creates a new <see cref="XmlaSoapWebClient{T}"/>.
        /// </summary>
        /// <typeparam name="T">Type of the result that this web client returns.</typeparam>
        /// <returns>The client used to make calls to the <see cref="System.Uri"/> specified in the <see cref="ConnectionSettings"/>.</returns>
        public XmlaSoapWebClient<T> GetXmlaSoapWebClient<T>() where T : class, IXmlaMethodResult
        {
            Encoding encoding = Encoding.UTF8;
            if (this.XmlaConnectionSettings != null)
            {
                encoding = this.XmlaConnectionSettings.Encoding;
            }

            XmlaSoapWebClient<T> client = new XmlaSoapWebClient<T>(this.XmlaConnectionSettings.ServerUri, encoding);
            if (this.XmlaConnectionSettings.Credentials != null)
            {
                client.Credentials = this.XmlaConnectionSettings.Credentials;
            }

            return client;
        }

        #endregion // Internal Methods

        #endregion // Methods
    }
}
