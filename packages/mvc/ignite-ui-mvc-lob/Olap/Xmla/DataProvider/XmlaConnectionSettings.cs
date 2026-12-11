using System;
using System.ComponentModel;
using Infragistics.Olap.Data;
using Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008;

namespace Infragistics.Olap.Xmla
{
    using System.Globalization;
    using System.Text;

    /// <summary>
    /// Connection settings for connecting to XMLA web service.
    /// </summary>
    public class XmlaConnectionSettings : IOlapConnectionSettings
    {
        #region Members

        private XmlaPropertiesCollection _discoverProperties;
        private XmlaPropertiesCollection _executeProperties;

        #endregion // Members

        #region Constructor

        /// <summary>
        /// Initializes static members of the <see cref="XmlaConnectionSettings"/> class. 
        /// Registers classes into container.
        /// </summary>
        static XmlaConnectionSettings()
        {
            OlapComposition olapComposition = new OlapComposition();
            olapComposition.AddOlapPart<XmlaDataSource>(typeof(IDataProvider));
            olapComposition.AddOlapPart<XmlaDataProvider>(typeof(IOlapConnection));
            olapComposition.AddOlapPart<XmlaConnection>(typeof(IConnectionSettings));
            olapComposition.AddOlapPart<XmlaConnectionSettings>();

            OlapContainer<IOlapViewModel>.Instance.Register(typeof(XmlaConnectionSettings), olapComposition);

            OlapComposition dataProviderComposition = new OlapComposition();
            dataProviderComposition.AddOlapPart<XmlaDataProvider>(typeof(IOlapConnection));
            dataProviderComposition.AddOlapPart<XmlaConnection>(typeof(IConnectionSettings));
            dataProviderComposition.AddOlapPart<XmlaConnectionSettings>();

            OlapContainer<IDataProvider>.Instance.Register(typeof(XmlaConnectionSettings), dataProviderComposition);

            OlapComposition filterComposition = new OlapComposition();
            filterComposition.AddOlapPart<FilterViewModelBase>(typeof(IOlapViewModel), typeof(IDataProvider), typeof(ICube), typeof(IHierarchy));
            filterComposition.AddOlapPart<XmlaDataProvider>(typeof(IOlapConnection));
            filterComposition.AddOlapPart<XmlaConnection>(typeof(IConnectionSettings));
            filterComposition.AddOlapPart<XmlaConnectionSettings>();
            filterComposition.AddOlapPart<Cube>();
            filterComposition.AddOlapPart<Hierarchy>();

            OlapContainer<IFilterViewModel>.Instance.Register(typeof(XmlaConnectionSettings), filterComposition);

            OlapComposition measureComposition = new OlapComposition();
            measureComposition.AddOlapPart<BaseMeasureViewModel>(typeof(IOlapViewModel), typeof(IDataProvider), typeof(ICube), typeof(IMeasure));
            measureComposition.AddOlapPart<XmlaDataProvider>(typeof(IOlapConnection));
            measureComposition.AddOlapPart<XmlaConnection>(typeof(IConnectionSettings));
            measureComposition.AddOlapPart<XmlaConnectionSettings>();
            measureComposition.AddOlapPart<Cube>();
            measureComposition.AddOlapPart<Measure>();

            OlapContainer<IMeasureViewModel>.Instance.Register(typeof(XmlaConnectionSettings), measureComposition);
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="XmlaConnectionSettings"/> class.
        /// </summary>
        public XmlaConnectionSettings()
        {
            this._discoverProperties = new XmlaPropertiesCollection();
            this._executeProperties = new XmlaPropertiesCollection();
            this.Encoding = System.Text.Encoding.UTF8;
        }

        #endregion // Constructor
        
        #region Properties

        #region ServerUri
        /// <summary>
        /// Gets or sets the server URL. 
        /// <example>Microsoft SQL Analysis Server: http://[domain:port]/olap/msmdpump.dll</example>
        /// </summary>
        /// <value>The server URI.</value>
        [TypeConverter(typeof(UriTypeConverter))]
        public Uri ServerUri { get; set; }

        #endregion // ServerUri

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

        #region Encoding
        /// <summary>
        /// Gets or sets the encoding used when the XMLA message is encoded/decodes. The default value is <see cref="System.Text.Encoding.UTF8"/>.
        /// </summary>
        [TypeConverter(typeof(StringToEncodingConverter))]
        public Encoding Encoding
        {
            get;
            set;
        }

        #endregion // Encoding

        #region DiscoverProperties
        /// <summary>
        /// Gets the collection of properties used when XMLA Discover method is executed.
        /// </summary>
        public XmlaPropertiesCollection DiscoverProperties
        {
            get
            {
                return this._discoverProperties;
            }
        }

        #endregion // DiscoverProperties

        #region ExecuteProperties
        /// <summary>
        /// Gets the collection of properties used when XMLA Execute method is executed.
        /// </summary>
        public XmlaPropertiesCollection ExecuteProperties
        {
            get
            {
                return this._executeProperties;
            }
        }

        #endregion // ExecuteProperties

        #region HasConnectionSettings

        public bool HasConnectionSettings
        {
            get
            {
                return this.ServerUri != null;
            }
        }

        #endregion //HasConnectionSettings

        #endregion // Properties
    }

    public class StringToEncodingConverter : TypeConverter
    {
        #region Overrides

        #region CanConvertFrom

        /// <summary>
        /// Returns true if an <paramref name="sourceType"/> is type of <see cref="string"/>.
        /// </summary>
        /// <param name="context">An <see cref="ITypeDescriptorContext"/> that provides a format context.</param>
        /// <param name="sourceType">A <see cref="Type"/> that represents the type you want to convert from.</param>
        /// <returns><b>true</b> if this converter can perform the conversion; otherwise, <b>false</b>.</returns>
        public override bool CanConvertFrom(ITypeDescriptorContext context, Type sourceType)
        {
            return sourceType == typeof(string);
        }

        #endregion // CanConvertFrom

        #region ConvertFrom

        /// <summary>
        /// Converts the given object to type of <see cref="Encoding"/>, using the specified context and culture information.
        /// </summary>
        /// <param name="context">An <see cref="ITypeDescriptorContext"/> that provides a format context.</param>
        /// <param name="culture">The <see cref="CultureInfo"/> to use as the current culture.</param>
        /// <param name="value">The <see cref="Object"/> to convert.</param>
        /// <returns>An <see cref="Object"/> that represents the converted value.</returns>
        public override object ConvertFrom(ITypeDescriptorContext context, CultureInfo culture, object value)
        {
            string valueInstance = value as string;
            Encoding encoding = Encoding.UTF8;
            if (valueInstance != null)
            {
#if WPF
                int codePage;
                if (int.TryParse(valueInstance, out codePage))
                {
                    try
                    {
                        encoding = Encoding.GetEncoding(codePage);
                    }
                    catch
                    {
                        return encoding;
                    }
                }
#endif
                try
                {
                    encoding = Encoding.GetEncoding(valueInstance);
                }
                catch
                {
                    return encoding;
                }
            }

            return encoding;
        }

        #endregion // ConvertFrom

        #endregion // Overrides
    }
}
