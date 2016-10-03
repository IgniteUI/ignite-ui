using System;

namespace Infragistics.Web.Mvc3.Test.OptionCoverage
{
    class WidgetTester : OptionCoverageTesterBase
    {
        public WidgetTester(ApiClasses.Widget testWidget, Type widgetMVCHelperType)
        {
            this.Options = testWidget.Options;
            this.OptionMethods = widgetMVCHelperType.GetMethods();
        }
    }
}
