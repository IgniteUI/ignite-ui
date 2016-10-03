using System.Collections.Generic;
using System.Linq;
using System.Reflection;

namespace Infragistics.Web.Mvc3.Test.OptionCoverage
{
    class OptionCoverageTesterBase
    {
        protected ApiClasses.Option Parent { get; set; }
        protected IEnumerable<ApiClasses.Option> Options { get; set; }
        protected IEnumerable<MethodInfo> OptionMethods { get; set; }

        internal virtual MVCCoverageResults ExecuteTest()
        {
            var testResults = new MVCCoverageResults();

            if (Options != null)
            {
                foreach (var option in Options)
                {
                    var methodInfo = TestMethodExists(testResults, OptionMethods, option, Parent);

                    if (option.Children != null && option.Children.Count() > 0)
                    {
                        if (methodInfo == null)
                        {
                            //  Add fail result entries for all child options in case parent is not supported
                            testResults.AddRange(from child in option.Children
                                                 select new MVCCoverageItem { OptionName = child.Name });
                        }
                        else
                        {
                            //  Create complex option tester object and execute test.
                            //  Add any fail results detected by the complex option tester.
                            var complexOptionTester = CreateTester(option, methodInfo);
                            testResults.AddRange(complexOptionTester.ExecuteTest());
                        }
                    }
                }
            }

            return testResults;
        }

        private MethodInfo TestMethodExists(MVCCoverageResults testResults, IEnumerable<MethodInfo> optionMethods,
            ApiClasses.Option option, ApiClasses.Option parent)
        {
            string expectedMethodName = CalculateMethodName(option);
            var methodInfo = optionMethods.FirstOrDefault(method => method.Name == expectedMethodName);

            if (methodInfo == null)
            {
                //  Add fail result if the current option has no corresponding method in the MVC helper
                testResults.Add(new MVCCoverageItem
                {
                    OptionName = option.Name,
                    Parent = (parent != null ? parent.Name : string.Empty)
                });
            }
            return methodInfo;
        }

        private string CalculateMethodName(ApiClasses.Option option)
        {
            //  Return Pascal case of option name
            return option.Name.Substring(0, 1).ToUpper() + option.Name.Substring(1, option.Name.Length - 1);
        }

        /// <summary>
        /// Factory method which creates the proper ComplexOptionTester descendant depending on
        /// the complex option passed and the helper method which supports that option.
        /// </summary>
        /// <param name="option">Complex option</param>
        /// <param name="methodInfo">Metadata about the helper method that supports the complex option passed</param>
        /// <returns>Complex option descendant</returns>
        private OptionCoverageTesterBase CreateTester(ApiClasses.Option option, MethodInfo methodInfo)
        {
            var paramList = methodInfo.GetParameters();
            if (paramList.Any(parameter => parameter.ParameterType.IsGenericType &&
                parameter.ParameterType.GetGenericTypeDefinition().FullName == "System.Action`1"))
            {
                //  Create COActionTester
                return new ActionTester(option, methodInfo);
            }
            else
            {
                //  Create COMethodTester
                return new MethodTester(option, methodInfo);
            }
        }
    }
}
