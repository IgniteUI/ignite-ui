
namespace Infragistics.Olap.Xmla
{
    using System;
    using System.Collections.Generic;
    using System.Xml.Linq;

    /// <summary>
    /// Provides an information about XMLA Discover method.
    /// </summary>
    public sealed class XmlaSoapMethodDiscover : XmlaSoapMethod
    {
        private const string MethodName = "Discover";
        private const string RequestTypeConstant = "RequestType";
        private const string RestrictionsConstant = "Restrictions";
        private const string RestrictionListConstant = "RestrictionList";
        private const string SessionIdConstant = "SessionId";

        private Dictionary<string, object> _restrictions;

        /// <summary>
        /// Initializes a new instance of the <see cref="XmlaSoapMethodDiscover"/> class.
        /// </summary>
        /// <param name="requestType">Type of the request.</param>
        public XmlaSoapMethodDiscover(string requestType)
        {
            this.HeaderType = XmlaSoapMessageHeader.None;
            this.RequestType = requestType;
            this._restrictions = new Dictionary<string, object>();
        }

        /// <summary>
        /// Gets the additional restrictions applied to Discover request.
        /// </summary>
        public Dictionary<string, object> Restrictions
        {
            get { return this._restrictions; }
        }

        /// <summary>
        /// Gets the type of the request.
        /// </summary>
        public string RequestType
        {
            get;
            private set;
        }

        /// <summary>
        /// Gets the name the method is identified with.
        /// </summary>
        public override string Name
        {
            get { return MethodName; }
        }

        /// <summary>
        /// Gets or sets the header applied to XMLA SOAP message.
        /// </summary>
        public XmlaSoapMessageHeader HeaderType
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or sets the session id for the request message.
        /// </summary>
        public string SessionId { get; set; }

        /// <summary>
        /// Populates the <see cref="XmlaSoapMethod.Parameters"/> collection with the elements used to form Discover/Execute methods.
        /// </summary>
        /// <param name="headerNamespace">The header namespace.</param>
        public override void Construct(XNamespace headerNamespace)
        {
            XNamespace analysis = XNamespace.Get(XmlaNamespace.Analysis);
            XElement requestType = new XElement(XName.Get(RequestTypeConstant, analysis.NamespaceName));
            requestType.Value = this.RequestType;

            XElement properties = new XElement(XName.Get(PropertiesConstant, XmlaNamespace.Analysis));
            XElement propertyList = new XElement(XName.Get(PropertyListConstant, properties.Name.Namespace.NamespaceName));
            properties.Add(propertyList);

            XElement restrictions = new XElement(XName.Get(RestrictionsConstant, XmlaNamespace.Analysis));
            XElement restrictionList = new XElement(XName.Get(RestrictionListConstant, restrictions.Name.Namespace.NamespaceName));
            restrictions.Add(restrictionList);

            foreach (XmlaQueryProperty property in this.Properties)
            {
                propertyList.Add(new XElement(XName.Get(property.PropertyName, XmlaNamespace.Analysis), property.Value));
            }

            foreach (KeyValuePair<string, object> restriction in this._restrictions)
            {
                restrictionList.Add(new XElement(XName.Get(restriction.Key, ""), restriction.Value));
            }

            this.ParametersList.Add(requestType);
            this.ParametersList.Add(restrictions);
            this.ParametersList.Add(properties);

            //if (this.HeaderType == XmlaSoapMessageHeader.None || 
            //    (string.IsNullOrEmpty(this.SessionId) && this.HeaderType != XmlaSoapMessageHeader.BeginSession))
            //{
            //    return;
            //}

            //string sessionHeaderName = this.HeaderType.ToString();
            //XElement session = new XElement( XName.Get(sessionHeaderName, headersNamespace.NamespaceName));
            //session.Add(new XAttribute(XName.Get("mustUnderstand", ""), "1"));

            //if (this.HeaderType != XmlaSoapMessageHeader.BeginSession)
            //{
            //    if (string.IsNullOrEmpty(this.SessionId))
            //    {
            //        throw new InvalidOperationException(string.Format("{0} needs SessionId.", this.HeaderType));
            //    }

            //    session.Add(new XAttribute(XName.Get(SessionIdConstant, ""), this.SessionId));
            //}

            //this.HeadersList.Add(session);
        }
    }
}