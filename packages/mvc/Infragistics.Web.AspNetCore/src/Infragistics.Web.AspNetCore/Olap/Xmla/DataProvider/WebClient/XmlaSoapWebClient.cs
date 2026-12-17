using System.Xml.Linq;
using Infragistics.Olap.Xmla.Core.Serializer;

namespace Infragistics.Olap.Xmla
{
    using System;
    using System.Collections.Generic;
    using System.ComponentModel;
    using System.Net;
    using System.Text;
    using System.IO;

#if !TINYCLR   
#if !WPF && !MVC
    using System.Net.Browser;
#else
    using System.Linq;
    using System.Net.Http;
    using System.Net.Http.Headers;
    using System.Threading;
    using System.Threading.Tasks;
    using Microsoft.Extensions.Caching.Memory;
#endif
#endif

    #region XmlaSoapWebClient
    /// <summary>
    /// A base web client for requests sent to XMLA service.
    /// </summary>
    public abstract class XmlaSoapWebClient
    {
        #region Members

        private static List<string> _registeredPrefixes;

        // Shared, so that the requests reuse their connections. The handler keeps the connections of each Windows identity
        // apart, so it is safe with impersonation.
        private static readonly HttpClient DefaultCredentialsClient = CreateClient(CredentialCache.DefaultCredentials);

        // The same for the users of ServerCredentials, a client each. A client nobody used for a while is dropped, not
        // disposed: a long query may still use it, and its idle connections are closed by then.
        private static readonly MemoryCache UserClients = new MemoryCache(new MemoryCacheOptions());
        private static readonly TimeSpan UserClientIdleTime = TimeSpan.FromMinutes(5);

        #endregion // Members

        #region Constructors

        static XmlaSoapWebClient()
        {
            _registeredPrefixes = new List<string>();
        }

        #endregion // Constructors

        #region Methods

        #region RegisterPrefix

#if !WPF && !TINYCLR && !MVC
        public static bool RegisterPrefix(string prefix)
        {
            if (_registeredPrefixes.Contains(prefix))
            {
                return true;
            }

            bool register = WebRequest.RegisterPrefix(prefix, WebRequestCreator.ClientHttp);

            if (register)
            {
                _registeredPrefixes.Add(prefix);
            }

            return register;
        }
#endif

        #endregion // RegisterPrefix

        #region GetClient

        /// <summary>
        /// Gets the client for requests with the given credentials, or with those of the process when they are null.
        /// Requests of the same user share one. The caller disposes it when it is not shared.
        /// </summary>
        internal static HttpClient GetClient(ICredentials credentials, out bool shared)
        {
            shared = true;
            if (credentials == null || credentials == CredentialCache.DefaultCredentials)
            {
                return DefaultCredentialsClient;
            }

            if (credentials is NetworkCredential user)
            {
                // By value, as an action usually creates the credentials for each request. With the password, as the server
                // can keep a connection signed in: a wrong password must not get one that the right password opened.
                var key = (user.Domain, user.UserName, user.Password);
                // The cache alone would let simultaneous first requests create a client each.
                lock (UserClients)
                {
                    return UserClients.GetOrCreate(key, entry =>
                    {
                        entry.SlidingExpiration = UserClientIdleTime;
                        // A copy, as the application can change its object.
                        return CreateClient(new NetworkCredential(key.UserName, key.Password, key.Domain));
                    });
                }
            }

            // Other kinds, such as a CredentialCache, do not tell which users they hold.
            shared = false;
            return CreateClient(credentials);
        }

        private static HttpClient CreateClient(ICredentials credentials)
        {
            SocketsHttpHandler handler = new SocketsHttpHandler
            {
                Credentials = credentials,
                // A shared client must not send one user's cookies with another's request. The MVC wrappers use none either.
                UseCookies = false,
                // The limit ASP.NET sets for the MVC wrappers; more requests wait. msmdpump.dll answers 503 to many at once.
                MaxConnectionsPerServer = 12 * Environment.ProcessorCount,
                // Follows changes in DNS.
                PooledConnectionLifetime = TimeSpan.FromMinutes(5)
            };
            // No timeout, as in the MVC wrappers: how long a query may run is up to the XMLA server.
            return new HttpClient(handler) { Timeout = Timeout.InfiniteTimeSpan };
        }

        #endregion // GetClient

        #endregion // Methods
    }
    #endregion // XmlaSoapWebClient

    #region XmlaSoapWebClient<T>
    /// <summary>
    /// A web client for requests of specific type <typeparamref name="T"/> sent to XMLA service.
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class XmlaSoapWebClient<T> : XmlaSoapWebClient where T : class, IXmlaMethodResult
    {
        #region Members

        private readonly Encoding _encoding;
        private bool _requestCompleted;

        #endregion // Members

        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="XmlaSoapWebClient&lt;T&gt;"/> class.
        /// </summary>
        /// <param name="serverUri">The XMLA server URI.</param>
        /// <param name="encoding">The encoding.</param>
        public XmlaSoapWebClient(Uri serverUri, Encoding encoding)
        {
            this._encoding = encoding;
            this.ServerUri = serverUri;
        }

        #endregion

        #region Events

        /// <summary>
        /// Occurs when the request against XMLA service has completed.
        /// </summary>
        public event EventHandler<RequestCompletedEventArgs<T>> RequestCompleted;

        #endregion // Events

        #region Properties

        #region Credentials

        /// <summary>
        /// Gets or sets the <see cref="XmlaNetworkCredential"/> used to authenticate against XMLA service.
        /// </summary>
        public ICredentials Credentials
        {
            get;
            set;
        }

        #endregion // Credentials

        #region ServerUri

        /// <summary>
        /// Gets the XMLA server URI the request is sent to.
        /// </summary>
        public Uri ServerUri
        {
            get;
            private set;
        }

        #endregion // ServerUri

        /// <summary>
        /// Gets a value indicating whether the request is completed.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if the request is completed; otherwise, <c>false</c>.
        /// </value>
        public bool IsCompleted
        {
            get
            {
                return this._requestCompleted;
            }
        }

        #endregion // Properties

        #region Methods

        #region Public Methods

        #region RequestAsync

        /// <summary>
        /// Sends an asynchronous request for the specified xmla method against the XMLA service.
        /// </summary>
        /// <param name="xmlaSoapMethod">The xmla method which specifies the type of the request.</param>
        public void RequestAsync(IXmlaSoapMethod xmlaSoapMethod)
        {
            this.RequestAsync(xmlaSoapMethod, null);
        }

        /// <summary>
        /// Sends an asynchronous request for the specified xmla method against the XMLA service.
        /// </summary>
        /// <param name="xmlaSoapMethod">The xmla method which specifies the type of the request.</param>
        /// <param name="userData">The user provided object.</param>
        public void RequestAsync(IXmlaSoapMethod xmlaSoapMethod, object userData)
        {
            XmlaSoapMessageBuilder messageBuilder = new XmlaSoapMessageBuilder();
            messageBuilder.XmlaMethod = xmlaSoapMethod;

            // Not awaited: RequestCompleted reports the result and any error.
            _ = this.SendAsync(messageBuilder.Build(), userData);
        }

        #endregion // RequestAsync

        #endregion // Public Methods

        #region Protected Methods

        #region OnRequestCompleted

        /// <summary>
        /// Raises the <see cref="RequestCompleted"/> event.
        /// </summary>
        /// <param name="args">The <see cref="Infragistics.Olap.Xmla.RequestCompletedEventArgs&lt;T&gt;"/> instance containing the event data.</param>
        protected virtual void OnRequestCompleted(RequestCompletedEventArgs<T> args)
        {
            if (this.RequestCompleted != null)
            {
                this.RequestCompleted(this, args);
            }
        }

        #endregion // OnRequestCompleted

        #endregion // Protected Methods

        #region Private Methods

        #region SendAsync

        private async Task SendAsync(string xmlaRequest, object userData)
        {
            T result = null;
            Exception error = null;
            HttpClient client = GetClient(this.Credentials, out bool shared);
            try
            {
                using (HttpRequestMessage message = new HttpRequestMessage(HttpMethod.Post, this.ServerUri))
                {
                    message.Headers.Add("UserAgent", "XmlaClient");
                    message.Headers.Add("SOAPAction", "urn:schemas-microsoft-com:xml-analysis:Execute");
                    message.Content = new ByteArrayContent(this._encoding.GetBytes(xmlaRequest));
                    message.Content.Headers.ContentType = new MediaTypeHeaderValue("text/xml");

                    using (HttpResponseMessage response = await client.SendAsync(message).ConfigureAwait(false))
                    {
                        response.EnsureSuccessStatusCode();
                        using (Stream stream = await response.Content.ReadAsStreamAsync().ConfigureAwait(false))
                        {
                            result = ReadResponse(XDocument.Load(stream));
                        }
                    }
                }
            }
            catch (Exception e)
            {
                error = e;
            }
            finally
            {
                if (!shared)
                {
                    client.Dispose();
                }
            }

            this._requestCompleted = true;
            this.OnRequestCompleted(new RequestCompletedEventArgs<T>(result, error, false, userData));
        }

        #endregion // SendAsync

        #region ReadResponse

        private static T ReadResponse(XDocument response)
        {
            const string SoapNamespace = "http://schemas.xmlsoap.org/soap/envelope/";
            XElement envelope = response.Element(XName.Get("Envelope", SoapNamespace));
            XElement body = envelope?.Element(XName.Get("Body", SoapNamespace));
            if (body == null)
            {
                throw new InvalidDataException("The XMLA server's response is not a SOAP message.");
            }

            XElement faultElement = body.Element(XName.Get("Fault", SoapNamespace));
            if (faultElement != null)
            {
                throw new Exception(new XmlaSoapFaultXmlTypeSerializer().Deserialize(faultElement).FaultString);
            }

            // <DiscoverResponse> or <ExecuteResponse>, <return>, <root>. The namespace of <root> tells what the result is.
            XElement root = body.Elements().FirstOrDefault()
                ?.Element(XName.Get("return", XmlaNamespace.Analysis))
                ?.Elements().FirstOrDefault(e => e.Name.LocalName == "root");
            if (root == null)
            {
                throw new InvalidDataException("The XMLA server's response has no result.");
            }

            IXmlaMethodResult result;
            if (typeof(T) == typeof(DiscoverResponseResult))
            {
                result = new DiscoverResponseResult { Return = root };
            }
            else
            {
                result = new ExecuteResponseResult { Return = root };
            }

            return (T)result;
        }

        #endregion // ReadResponse

        #endregion // Private Methods

        #endregion // Methods
    }

    #endregion // XmlaSoapWebClient<T>
}
