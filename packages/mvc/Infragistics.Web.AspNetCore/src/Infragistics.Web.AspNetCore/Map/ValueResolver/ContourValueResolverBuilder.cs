using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
using Microsoft.AspNetCore.Mvc;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Provides a fluent interface for adding various FillScale to a bubble series.
    /// </summary>
    public class ContourValueResolverBuilder
    {
        private ContourValueResolverModel _valueResolver;

        /// <summary>
        /// Gets the Value Resolver that has been set to add to the buuble series.
        /// </summary>
        public ContourValueResolverModel ValueResolver
        {
            get
            {
                return this._valueResolver;
            }
        }

        /// <summary>
        /// Creates a LinearContourValueResolver to add to a fill scale property.
        /// </summary>
        /// <returns>A wrapper to fluently build the value count.</returns>
        public LinearContourValueResolver Linear()
        {
            var linearResolver = new LinearContourValueResolver();
            this._valueResolver = linearResolver.Model;
            return linearResolver;
        }
    }
}
