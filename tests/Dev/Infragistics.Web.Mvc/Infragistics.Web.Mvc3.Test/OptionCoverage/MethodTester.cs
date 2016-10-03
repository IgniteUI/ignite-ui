using System.Collections.Generic;
using System.Linq;
using System.Reflection;

namespace Infragistics.Web.Mvc3.Test.OptionCoverage
{
    class MethodTester : OptionCoverageTesterBase
    {
        private IEnumerable<ParameterInfo> _parameterList;

        public MethodTester(ApiClasses.Option option, MethodInfo methodInfo)
        {
            this.Parent = option;
            this._parameterList = methodInfo.GetParameters();
        }

        internal override MVCCoverageResults ExecuteTest()
        {
            var testResults = new MVCCoverageResults();
            foreach (var option in this.Parent.Children)
            {
                if (!_parameterList.Any(parameter => parameter.Name == option.Name))
                {
                    testResults.Add(new MVCCoverageItem
                    {
                        OptionName = option.Name,
                        Parent = this.Parent.Name
                    });
                }
            }
            return testResults;
        }
    }
}
