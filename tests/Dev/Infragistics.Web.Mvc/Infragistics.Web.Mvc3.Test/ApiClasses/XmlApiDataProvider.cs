using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Xml.Serialization;
using System.IO;

namespace Infragistics.Web.Mvc3.Test.ApiClasses
{
    public static class XmlApiDataProvider 
    {
        public static ApiData GetApiData(string version, string controlXmlFile)
        {
            ApiData result =
                //TODO ApiData should be immutable
                new ApiData
                {
                    Classes = new Dictionary<string, Class>(),
                    Widgets = new Dictionary<string, Widget>(),
                };

            XmlSerializer classSerializer = new XmlSerializer(typeof(Class));
            XmlSerializer widgetSerializer = new XmlSerializer(typeof(Widget));

            string filePath = @"C:\work\NetAdvantage\DEV\jQuery\" + version + @"\Source\ClientUI\docs\" + controlXmlFile;
            string fileName = Path.GetFileNameWithoutExtension(filePath);
            bool isClass;
            //TODO 
            if (fileName.StartsWith("ig"))
            {
                isClass = true;
            }
            else if (fileName.StartsWith("ui"))
            {
                isClass = false;
            }
            else
            {
                Console.WriteLine("the file doesnot start with ig or ui!");
                return null;
            }

            using (FileStream fs = new FileStream(filePath, FileMode.Open, FileAccess.Read))
            {
                if (isClass)
                {
                    Class c = (Class)classSerializer.Deserialize(fs);
                    result.Classes.Add(fileName, c);
                }
                else
                {
                    Widget w = (Widget)widgetSerializer.Deserialize(fs);
                    result.Widgets.Add(fileName, w);
                }
            }

            return result;
        }


        public static Widget GetWidgetFromXml(string filePath)
        {
            XmlSerializer widgetSerializer = new XmlSerializer(typeof(Widget));
            Widget widget = null;

            using (FileStream fs = new FileStream(filePath, FileMode.Open, FileAccess.Read))
            {
                widget = (Widget)widgetSerializer.Deserialize(fs);
            }

            return widget;
        }
    }
}