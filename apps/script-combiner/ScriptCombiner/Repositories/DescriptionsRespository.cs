using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Util;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Web;
using System.Xml.Linq;

namespace Infragistics.ScriptCombiner.Repositories
{
	public class DescriptionsRespository : XmlRepositoryBase
	{
		protected static string descriptionsPath = HttpContext.Current.Server.MapPath("~\\") + "descriptions.xml";
		public readonly IFileSystem FileSystem;

		public DescriptionsRespository(string culture, IFileSystem fileHelper)
			: base(descriptionsPath, culture)
        {
            FileSystem = fileHelper;
        }

		internal string GetLocalizedDescription(string item, string lang)
		{
			if(this.Xml == null){
				Initialize();
			}
			
			XElement descriptionElement;
			try
			{
				descriptionElement = GetLocalizedXElementById("LocalizedDescriptionString", item, lang.ToUpper());
			}
			catch (Exception)
			{
				//item not found return empty string
				return "";
			}
			
			var localizeDescription = this.ParseAttributeValue("Value", descriptionElement);
			return localizeDescription;
		}

		internal string ParseAttributeValue(string attributeName, XElement element)
		{
			XAttribute attr;
			string val;

			attr = element.Attribute(attributeName);
			if (attr != null)
				val = attr.Value;
			else
				throw new Exception(ExceptionText.IndexMetadataTocExceptionString);

			return val;
		}

		internal string GetLocalizedGroupDescription(string key, string lang)
		{
			if (this.Xml == null)
			{
				Initialize();
			}
			var descriptionElement = GetLocalizedXElementById("LocalizedDescriptionString", key, lang.ToUpper());
			var localizeDescription = this.ParseAttributeValue("Value", descriptionElement);
			return localizeDescription;
		}
	}
}