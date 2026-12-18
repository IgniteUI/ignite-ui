using System;
using System.Threading.Tasks;
using Infragistics.Olap;
using Infragistics.Olap.Xmla;
using Infragistics.Olap.Xmla.Core;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// An attribute for an action which has to handle requests for a XMLA service.
    /// </summary>
    public class XmlaDataSourceActionAttribute : ActionFilterAttribute
    {
        /// <summary>
        /// Executes the action, which provides a <see cref="XmlaDataSourceModel"/>, and answers the request with the data of the XMLA service.
        /// </summary>
        /// <param name="context">The context of the action.</param>
        /// <param name="next">Executes the next filter or the action.</param>
        public override async Task OnActionExecutionAsync(ActionExecutingContext context, ActionExecutionDelegate next)
        {
            ActionExecutedContext executedContext = await next();
            if (executedContext.Canceled || (executedContext.Exception != null && !executedContext.ExceptionHandled))
            {
                return;
            }

            XmlaDataSourceModel model = ((Controller)executedContext.Controller).ViewData.Model as XmlaDataSourceModel;
            if (model == null)
            {
                throw new Exception("XmlaDataSourceModel is null.");
            }

            XmlaConnection connection = new XmlaConnection(new Uri(model.ServerUrl), model.ServerCredentials);
            executedContext.Result = await RemoteRequestHandler.HandleAsync(
                context.HttpContext.Request,
                new XmlaDataProvider(connection, null),
                model.RequestSerializer,
                model.ResponseSerializer);
        }
    }
}
