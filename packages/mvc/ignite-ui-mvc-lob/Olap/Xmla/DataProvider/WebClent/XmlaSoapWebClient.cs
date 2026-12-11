using System.Xml;
using System.Xml.Linq;
using System.Xml.Serialization;
using Infragistics.Olap.Xmla.Core.Serializer;

namespace Infragistics.Olap.Xmla
{
    using System;
    using System.Collections.Generic;
    using System.ComponentModel;
    using System.Net;
    using System.Text;
    using System.IO;
    using System.ServiceModel;
#if !TINYCLR
    using System.ServiceModel.Channels;
#if !WPF && !MVC
    using System.Net.Browser;
#else
    using System.Net.Cache;
    using System.IO.Compression;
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

        private WebClient _webClient;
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
            this._webClient = new WebClient();
#if DEBUG && WPF
            this._webClient.Proxy = WebRequest.DefaultWebProxy;
#endif
            this._webClient.Encoding = encoding;
#if SILVERLIGHT || TINYCLR
            this._webClient.UploadStringCompleted += this.RequestStringAsyncCompleted;
#else
            this._webClient.UploadDataCompleted += this.RequestDataAsyncCompleted;
#endif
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
#if !WPF && !TINYCLR && !MVC
            if (DesignerProperties.IsInDesignTool)
            {
                return;
            }
#endif
            XmlaSoapMessageBuilder messageBuilder = new XmlaSoapMessageBuilder();
            messageBuilder.XmlaMethod = xmlaSoapMethod;

            string xmlaRequest = messageBuilder.Build();


#if !WPF && !TINYCLR && !MVC
            if (RegisterPrefix(this.ServerUri.AbsoluteUri))
            {
#endif

            if (this.Credentials != null)
            {
#if !WPF && !TINYCLR && !MVC
                    this._webClient.UseDefaultCredentials = false;
                    this._webClient.Credentials = this.Credentials;
                    
#else
                //CredentialCache cache = new CredentialCache();
                //cache.Add(this.ServerUri, "Digest", this.Credentials);
                //cache.Add(this.ServerUri, "Basic", this.Credentials);
                //cache.Add(this.ServerUri, "NTLM", this.Credentials);
                //this._webClient.Credentials = cache;  

                this._webClient.Credentials = this.Credentials;
#endif
            }
            else
            {
                this._webClient.Credentials = null;
#if !TINYCLR
                this._webClient.UseDefaultCredentials = true;
#endif
            }
            
            //https://msdn.microsoft.com/en-us/library/ee301289(v=sql.105).aspx
            this._webClient.Headers["UserAgent"] = "XmlaClient";
                this._webClient.Headers["SOAPAction"] = "urn:schemas-microsoft-com:xml-analysis:Execute";
                this._webClient.Headers["Content-Type"] = "text/xml";
            //this._webClient.Headers["Content-Type"] = "application/sx+xpress";

#if SILVERLIGHT || TINYCLR
            // dont apply compresion when silvelight
            // JS translation has to be implemented in order to run this in JS. Probably the best is to use promises.
            this._webClient.UploadStringAsync(this.ServerUri, "POST", xmlaRequest, userData);
#else
            this._webClient.Headers["X-Transport-Caps-Negotiation-Flags"] = "1,0,0,0,1";
            this._webClient.UploadDataAsync(this.ServerUri, "POST", Encoding.UTF8.GetBytes(xmlaRequest), userData);
#endif


#if !WPF && !TINYCLR && !MVC
            }
#endif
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

        #region RequestAsyncCompleted
#if !SILVERLIGHT && ! TINYCLR
        private void RequestDataAsyncCompleted(object sender, UploadDataCompletedEventArgs e)
        {
            XDocument output = null;

            // DD - 11/2/2017 - TFS236629
            // Prevent an exception since some servers don't send this header
            string caps = null;

            if(_webClient.ResponseHeaders != null)
                caps = _webClient.ResponseHeaders["X-Transport-Caps-Negotiation-Flags"];

            string[] flags = null;

            if(caps != null)
                flags = caps.Split(',');

            if (flags!=null && flags.Length == 5 && flags[4] == "1")
            {
                // stream is compressed.
                this._requestCompleted = true;
                using (var decompressedStream = XmlaCompression.Decompress(e.Result))
                {
                    output = XDocument.Load(decompressedStream);
                }
            }
            else
            {
                string xml = Encoding.UTF8.GetString(e.Result);
                output = XDocument.Parse(xml);
            }

            this.OnRequestCompletedImpl(output, e.Error, e.Cancelled, e.UserState);
        }
#endif

        private void RequestStringAsyncCompleted(object sender, UploadStringCompletedEventArgs e)
        {
            this._requestCompleted = true;
            XDocument output = XDocument.Parse(e.Result);
            this.OnRequestCompletedImpl(output, e.Error, e.Cancelled, e.UserState);
        }

        #endregion // RequestAsyncCompleted

        #region OnRequestCompletedImpl

        private void OnRequestCompletedImpl(XDocument resultDocument, Exception errorObj, bool cancelled, object userState)
        {
            T result = null;
            Exception faultException = null;
            Exception error = null;
            if (!cancelled && errorObj == null)
            {
                try
                {
                    //var d =XDocument.Load()
                    //XDocument resultDocument = XDocument.Parse(e.Result/*xmlResponce*/);
                    var envelope = resultDocument.Element(XName.Get("Envelope", "http://schemas.xmlsoap.org/soap/envelope/"));
                    var body = envelope.Element(XName.Get("Body", "http://schemas.xmlsoap.org/soap/envelope/"));
                    var faultElement = body.Element(XName.Get("Fault", "http://schemas.xmlsoap.org/soap/envelope/"));
                    if (faultElement != null)
                    {
                        XmlaSoapFaultXmlTypeSerializer faultSerializer = new XmlaSoapFaultXmlTypeSerializer();
                        XmlaSoapFault fault = (XmlaSoapFault)faultSerializer.Deserialize(faultElement);

                        faultException =
                            new FaultException<XmlaSoapFault>(
                                fault,
                                new FaultReason(fault.FaultString),
                                new FaultCode(fault.FaultCode),
                                null);
                    }
                    else
                    {
                        if (typeof(T) == typeof(DiscoverResponseResult))
                        {
                            XElement discoverResponse =
                                body.Element(XName.Get("DiscoverResponse", XmlaNamespace.Analysis));
                            XElement returnElement =
                                discoverResponse.Element(XName.Get("return", XmlaNamespace.Analysis));
                            XElement root = returnElement.Element(XName.Get("root", XmlaNamespace.Rowset));
                            DiscoverResponseResult discoverResponseResult = new DiscoverResponseResult();
                            discoverResponseResult.Return = root;
                            result = (T)(IXmlaMethodResult)discoverResponseResult;
                        }
                        //TODO: implement the Execute method

                        if (typeof(T) == typeof(ExecuteResponseResult))
                        {
                            XElement response = body.Element(XName.Get("ExecuteResponse", XmlaNamespace.Analysis));
                            XElement returnElement = response.Element(XName.Get("return", XmlaNamespace.Analysis));
                            XElement root = returnElement.Element(XName.Get("root", XmlaNamespace.MdDataset));
                            ExecuteResponseResult executeResponseResult = new ExecuteResponseResult();
                            executeResponseResult.Return = root;

                            //XmlSerializer xmlSerializer = new XmlSerializer(typeof(T));
                            //result = (T)xmlSerializer.Deserialize(new StringReader(response.ToString()));
                            result = (T)(IXmlaMethodResult)executeResponseResult;
                        }
#if !TINYCLR
                        Session session = null;
                        XElement sessionElement = resultDocument.Element(XName.Get("Session", XmlaNamespace.Analysis));
                        if (sessionElement != null)
                        {
                            XmlSerializer headerSerializer = new XmlSerializer(typeof (Session));
                            session =
                                (Session) headerSerializer.Deserialize(new StringReader(sessionElement.ToString()));
                        }
                        if (session != null)
                        {
                            result.SessionId = session.SessionId;
                        }
#endif
                    }
                }
                catch (Exception e_)
                {
#if TINYCLR
                    //WORKAROUND: translator can't translate captured exceptions properly
                    error = (Exception)Script.Literal(@"e_");
#else
                    error = e_;
#endif
                }
            }
            
            if (error == null)
            {
                error = errorObj != null ? errorObj : faultException;
            }

            RequestCompletedEventArgs<T> args = new RequestCompletedEventArgs<T>(result, error, cancelled, userState);
            this.OnRequestCompleted(args);
        }
        
        #endregion // OnRequestCompletedImpl

        #endregion // Private Methods

        #endregion // Methods
    }

    #endregion // XmlaSoapWebClient<T>

    internal class Session
    {
        public string SessionId
        {
            get;
            set;
        }
    }
}