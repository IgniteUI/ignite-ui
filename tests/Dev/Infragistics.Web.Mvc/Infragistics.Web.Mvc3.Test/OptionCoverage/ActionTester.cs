using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;

namespace Infragistics.Web.Mvc3.Test.OptionCoverage
{
    class ActionTester : OptionCoverageTesterBase
    {
        public ActionTester(ApiClasses.Option option, MethodInfo methodInfo)
        {
            this.Parent = option;
            this.Options = option.Children;

            //  Get the generic argument to the generic action type
            Type builderType = methodInfo.GetParameters().First(parameter => 
                parameter.ParameterType.IsGenericType).ParameterType.GetGenericArguments()[0];
            //  Get all public instance method declared by the builder type
            var builderMethods = builderType.GetMethods(
                BindingFlags.Instance | BindingFlags.Public | BindingFlags.DeclaredOnly);
            var builderTypes = (from method in builderMethods
                             where method.ReturnType != typeof(void) && 
                                method.ReturnType.FullName != null && 
                                method.ReturnType.FullName.StartsWith("Infragistics.Web.Mvc")
                            select method.ReturnType).Distinct();

            var methodList = new List<MethodInfo>();
            foreach (var type in builderTypes)
            {
                var typeMethods = type.GetMethods(BindingFlags.Instance | BindingFlags.Public);
                methodList.AddRange(typeMethods);
            }
            this.OptionMethods = methodList;
        }
    }
}
