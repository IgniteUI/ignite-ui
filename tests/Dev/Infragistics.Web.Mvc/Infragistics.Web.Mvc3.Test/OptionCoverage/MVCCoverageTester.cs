using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.VisualStudio.TestTools.UnitTesting;

using Infragistics.Web.Mvc3.Test.ApiClasses;

namespace Infragistics.Web.Mvc3.Test.OptionCoverage
{
    class MVCCoverageTester
    {
        private string _widgetName;
        private Type _MVCHelperType;

        internal string Version { get; set; }
        internal List<MVCCoverageItem> SkipOptions { get; set; }
        internal FilePathToAPIDocsDelegate FilePathLogic { get; set; }

        internal MVCCoverageTester(string widgetName, Type MVCHelperType)
        {
            this._widgetName = widgetName;
            this._MVCHelperType = MVCHelperType;

            this.Version = "2013.1";
            this.SkipOptions = new List<MVCCoverageItem>();
            this.FilePathLogic = jQueryAPIDocs;
        }

        internal delegate string FilePathToAPIDocsDelegate(MVCCoverageTester testerInstance);

        internal static string jQueryAPIDocs(MVCCoverageTester testerInstance)
        {
            string controlXmlFile = string.Format("ui.{0}.xml", testerInstance._widgetName);
            string filePath = @"C:\work\NetAdvantage\DEV\jQuery\" + testerInstance.Version + @"\Source\ClientUI\docs\" + controlXmlFile;
            return filePath;
        }

        internal static string jQueryMobileAPIDocs(MVCCoverageTester testerInstance)
        {
            string controlXmlFile = string.Format("mobile.{0}.xml", testerInstance._widgetName);
            string filePath = @"C:\work\NetAdvantage\DEV\jQuery\" + testerInstance.Version + @"\Source\MobileUI\docs\" + controlXmlFile;

            return filePath;
        }

        internal void ExecuteTest()
        {
            string filePath = FilePathLogic(this);
            Widget testWidget = XmlApiDataProvider.GetWidgetFromXml(filePath);

            WidgetTester tester = new WidgetTester(testWidget, _MVCHelperType);
            MVCCoverageResults testResults = tester.ExecuteTest();

            MVCCoverageResults ignoredRemove = new MVCCoverageResults();
            ignoredRemove.AddRange(testResults.Except(SkipOptions, new MVCCoverageItemComparer()));

            DumpTestResults(ignoredRemove);
            Assert.IsTrue(ignoredRemove.Passed, string.Format("There are options that are not implemented in the MVC helper for {0}", _widgetName));
        }

        private static void DumpTestResults(MVCCoverageResults testResult)
        {
            foreach (var item in testResult)
            {
                Console.WriteLine(string.Format("Option {0} is not implemented{1}",
                    item.OptionName,
                    item.Parent != string.Empty ? string.Format(" for {0}", item.Parent) : string.Empty));
            }
        }
    }
}
