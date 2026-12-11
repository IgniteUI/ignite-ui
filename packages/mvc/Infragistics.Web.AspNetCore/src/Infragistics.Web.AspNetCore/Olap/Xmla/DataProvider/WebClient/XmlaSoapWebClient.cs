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

#if !TINYCLR   
#if !WPF && !MVC
    using System.Net.Browser;
#else

    using Newtonsoft.Json;
    using System.Net.Http;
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

        private HttpClient _httpClient;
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
            this._httpClient = new HttpClient();
#if DEBUG && WPF
            this._webClient.Proxy = WebRequest.DefaultWebProxy;
#endif
          //  this._httpClient.Encoding = encoding;
            //this._httpClient.UploadStringCompleted += this.RequestAsyncCompleted;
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

                  //  this._httpClient.Credentials = this.Credentials;
#endif
                }
                else
                {
                    //this._httpClient.Credentials = null;
#if !TINYCLR
                   // this._httpClient.UseDefaultCredentials = true;
#endif
                }
                HttpRequestMessage message = new HttpRequestMessage(HttpMethod.Post, this.ServerUri);
                this._httpClient.SendAsync(message);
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

        //private void RequestAsyncCompleted(object sender, UploadStringCompletedEventArgs e)
        //{
        //    this._requestCompleted = true;
        //    this.OnRequestCompletedImpl(e);
        //}

        #endregion // RequestAsyncCompleted

        #region OnRequestCompletedImpl

//        private void OnRequestCompletedImpl(UploadStringCompletedEventArgs e)
//        {
//            T result = null;
//            Exception faultException = null;
//            Exception error = null;
//            if (!e.Cancelled && e.Error == null)
//            {
//                try
//                {
//                    XDocument resultDocument = XDocument.Parse(e.Result);
//                    var envelope =
//                        resultDocument.Element(XName.Get("Envelope", "http://schemas.xmlsoap.org/soap/envelope/"));
//                    var body = envelope.Element(XName.Get("Body", "http://schemas.xmlsoap.org/soap/envelope/"));
//                    var faultElement = body.Element(XName.Get("Fault", "http://schemas.xmlsoap.org/soap/envelope/"));
//                    if (faultElement != null)
//                    {
//                        XmlaSoapFaultXmlTypeSerializer faultSerializer = new XmlaSoapFaultXmlTypeSerializer();
//                        XmlaSoapFault fault = (XmlaSoapFault)faultSerializer.Deserialize(faultElement);

//                        faultException = new Exception(fault.FaultString);
//                            //new FaultException<XmlaSoapFault>(
//                            //    fault,
//                            //    new FaultReason(fault.FaultString),
//                            //    new FaultCode(fault.FaultCode),
//                            //    null);
//                    }
//                    else
//                    {
//                        if (typeof(T) == typeof(DiscoverResponseResult))
//                        {
//                            XElement discoverResponse =
//                                body.Element(XName.Get("DiscoverResponse", XmlaNamespace.Analysis));
//                            XElement returnElement =
//                                discoverResponse.Element(XName.Get("return", XmlaNamespace.Analysis));
//                            XElement root = returnElement.Element(XName.Get("root", XmlaNamespace.Rowset));
//                            DiscoverResponseResult discoverResponseResult = new DiscoverResponseResult();
//                            discoverResponseResult.Return = root;
//                            result = (T)(IXmlaMethodResult)discoverResponseResult;
//                        }
//                        //TODO: implement the Execute method

//                        if (typeof(T) == typeof(ExecuteResponseResult))
//                        {
//                            XElement response = body.Element(XName.Get("ExecuteResponse", XmlaNamespace.Analysis));
//                            XElement returnElement = response.Element(XName.Get("return", XmlaNamespace.Analysis));
//                            XElement root = returnElement.Element(XName.Get("root", XmlaNamespace.MdDataset));
//                            ExecuteResponseResult executeResponseResult = new ExecuteResponseResult();
//                            executeResponseResult.Return = root;

//                            //XmlSerializer xmlSerializer = new XmlSerializer(typeof(T));
//                            //result = (T)xmlSerializer.Deserialize(new StringReader(response.ToString()));
//                            result = (T)(IXmlaMethodResult)executeResponseResult;
//                        }
//#if !TINYCLR
//                        Session session = null;
//                        XElement sessionElement = resultDocument.Element(XName.Get("Session", XmlaNamespace.Analysis));
//                        if (sessionElement != null)
//                        {
                            
                          
//                            session =
//                                (Session)JsonConvert.DeserializeObject(sessionElement.ToString());
//                        }
//                        if (session != null)
//                        {
//                            result.SessionId = session.SessionId;
//                        }
//#endif
//                    }
//                }
//                catch (Exception e_)
//                {
//#if TINYCLR
//                    //WORKAROUND: translator can't translate captured exceptions properly
//                    error = (Exception)Script.Literal(@"e_");
//#else
//                    error = e_;
//#endif
//                }
//            }
            
//            if (error == null)
//            {
//                error = e.Error != null ? e.Error : faultException;
//            }

//            RequestCompletedEventArgs<T> args = new RequestCompletedEventArgs<T>(result, error, e.Cancelled, e.UserState);
//            this.OnRequestCompleted(args);
//        }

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