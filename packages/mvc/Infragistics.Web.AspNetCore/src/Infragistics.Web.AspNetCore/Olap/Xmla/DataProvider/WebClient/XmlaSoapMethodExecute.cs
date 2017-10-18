
namespace Infragistics.Olap.Xmla
{
    using System.Collections.Generic;
    using System.Xml.Linq;

    /// <summary>
    /// Provides an information about XMLA Execute method.
    /// </summary>
    public class XmlaSoapMethodExecute : XmlaSoapMethod
    {
        private const string MethodName = "Execute";
        private const string CommandConstant = "Command";
        private const string StatementConstant = "Statement";

        /// <summary>
        /// Initializes a new instance of the <see cref="XmlaSoapMethodExecute"/> class.
        /// </summary>
        /// <param name="statement">The statement applied to XMLA Command element.</param>
        public XmlaSoapMethodExecute(string statement)
        {
            this.Statement = statement;
        }

        /// <summary>
        /// Gets the name the method is identified with.
        /// </summary>
        public override string Name
        {
            get { return MethodName; }
        }

        /// <summary>
        /// Gets the statement applied to XMLA Command element.
        /// </summary>
        public string Statement
        {
            get;
            private set;
        }

        /// <summary>
        /// Populates the <see cref="XmlaSoapMethod.Properties"/> collection with the elements used to form Execute method.
        /// </summary>
        /// <param name="headerNamespace">The header namespace.</param>
        public override void Construct(XNamespace headerNamespace)
        {
            XNamespace analysis = XNamespace.Get(XmlaNamespace.Analysis);
            XElement command = new XElement(XName.Get(CommandConstant, analysis.NamespaceName));

            XElement statement = new XElement(XName.Get(StatementConstant, analysis.NamespaceName));
            statement.Value = this.Statement;
            command.Add(statement);

            XElement properties = new XElement(XName.Get(PropertiesConstant, XmlaNamespace.Analysis));
            XElement propertyList = new XElement(XName.Get(PropertyListConstant, properties.Name.Namespace.NamespaceName));
            properties.Add(propertyList);

            foreach (XmlaQueryProperty property in this.Properties)
            {
                propertyList.Add(new XElement(XName.Get(property.PropertyName, XmlaNamespace.Analysis), property.Value));
            }

            this.ParametersList.Add(command);
            this.ParametersList.Add(properties);
        }
    }
}