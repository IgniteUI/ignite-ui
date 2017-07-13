using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using Infragistics.Olap;
using Infragistics.Olap.Core;
using Infragistics.Olap.Xmla.Core;
using Infragistics.Olap.Xmla;
using System.IO;
using System.Threading.Tasks;
using System.Threading;
using System.Net;
using Microsoft.AspNetCore.Http;
using Microsoft.Net.Http.Headers;
using Microsoft.AspNetCore.Mvc.Filters;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// An attribute for an action which has to handle requests for a XMLA service.
    /// </summary>
    public class XmlaDataSourceActionAttribute : ActionFilterAttribute
    {
        /// <summary>
        /// Called after the action method executes.
        /// </summary>
        /// <param name="filterContext">The filter context.</param>
        public override void OnActionExecuted(ActionExecutedContext filterContext)
        {
            Controller controller = (Controller)filterContext.Controller;
            XmlaDataSourceModel model = controller.ViewData.Model as XmlaDataSourceModel;
            if (model == null)
            {
                throw new Exception("XmlaDataSourceModel is null.");
            }

            IRemoteRequestSerializer requestSerializer;
            if (model.RequestSerializer == null)
            {
                requestSerializer = new JsonRemoteRequestSerializer();
            }
            else
            {
                requestSerializer = model.RequestSerializer;
            }

            IRemoteResponseSerializer responseSerializer;
            if (model.ResponseSerializer == null)
            {
                responseSerializer = new JsonRemoteResponseSerializer();
            }
            else
            {
                responseSerializer = model.ResponseSerializer;
            }

            IXmlaConnection connection = new XmlaConnection(new System.Uri(model.ServerUrl), model.ServerCredentials);
            IXmlaDataProvider provider = new XmlaDataProvider(connection, null);

            HttpRequest request = filterContext.HttpContext.Request;
            string requestData;
            using (StreamReader sr = new StreamReader(request.Body))
            {
                requestData = sr.ReadToEnd();
            }

            RemoteRequest xmlaRequest = requestSerializer.DeserializeRequest(requestData);
            
            object result;
            switch (xmlaRequest.Type)
            {
                case RemoteRequestType.DiscoverCatalogs:
                    result =
                        GetAsyncResult(() => provider.DiscoverCatalogsAsync(
                            KVPCollectionFromDictionary(xmlaRequest.Properties),
                            KVPCollectionFromDictionary(xmlaRequest.Restrictions)));
                    break;
                case RemoteRequestType.DiscoverCubes:
                    result =
                        GetAsyncResult(() => provider.DiscoverCubesAsync(
                            KVPCollectionFromDictionary(xmlaRequest.Properties),
                            KVPCollectionFromDictionary(xmlaRequest.Restrictions)));
                    break;
                case RemoteRequestType.DiscoverDimensions:
                    result =
                        GetAsyncResult(() => provider.DiscoverDimensionsAsync(
                            KVPCollectionFromDictionary(xmlaRequest.Properties),
                            KVPCollectionFromDictionary(xmlaRequest.Restrictions)));
                    break;
                case RemoteRequestType.DiscoverHierarchies:
                    result =
                        GetAsyncResult(() => provider.DiscoverHierarchiesAsync(
                            KVPCollectionFromDictionary(xmlaRequest.Properties),
                            KVPCollectionFromDictionary(xmlaRequest.Restrictions)));
                    break;
                case RemoteRequestType.DiscoverLevels:
                    result =
                        GetAsyncResult(() => provider.DiscoverLevelsAsync(
                            KVPCollectionFromDictionary(xmlaRequest.Properties),
                            KVPCollectionFromDictionary(xmlaRequest.Restrictions)));
                    break;
                case RemoteRequestType.DiscoverMeasures:
                    result =
                        GetAsyncResult(() => provider.DiscoverMeasuresAsync(
                            KVPCollectionFromDictionary(xmlaRequest.Properties),
                            KVPCollectionFromDictionary(xmlaRequest.Restrictions)));
                    break;
                case RemoteRequestType.DiscoverMeasureGroups:
                    result =
                        GetAsyncResult(() => provider.DiscoverMeasureGroupsAsync(
                            KVPCollectionFromDictionary(xmlaRequest.Properties),
                            KVPCollectionFromDictionary(xmlaRequest.Restrictions)));
                    break;
                case RemoteRequestType.DiscoverMeasureGroupDimensions:
                    result =
                        GetAsyncResult(() => provider.DiscoverMeasureGroupDimensionsAsync(
                            KVPCollectionFromDictionary(xmlaRequest.Properties),
                            KVPCollectionFromDictionary(xmlaRequest.Restrictions)));
                    break;
                case RemoteRequestType.DiscoverMembers:
                    result =
                        GetAsyncResult(() => provider.DiscoverMembersAsync(
                            KVPCollectionFromDictionary(xmlaRequest.Properties),
                            KVPCollectionFromDictionary(xmlaRequest.Restrictions)));
                    break;
                case RemoteRequestType.DiscoverKpis:
                    result =
                        GetAsyncResult(() => provider.DiscoverKpisAsync(
                            KVPCollectionFromDictionary(xmlaRequest.Properties),
                            KVPCollectionFromDictionary(xmlaRequest.Restrictions)));
                    break;
                case RemoteRequestType.ExecuteStatement:
                    result =
                        GetAsyncResult(() => provider.ExecuteStatementAsync(
                                xmlaRequest.Statement,
                                KVPCollectionFromDictionary(xmlaRequest.Properties),
                                KVPCollectionFromDictionary(xmlaRequest.Parameters)));
                    break;
                default:
                    result = null;
                    break;
            }

            if (result == null)
            {
                filterContext.Result = new StatusCodeResult(400);
                return;
            }

            string responseData = responseSerializer.SerializeResponse(result, xmlaRequest.Type);

            filterContext.Result =
                new ContentResult
                {
                    Content = responseData,                  
                    ContentType ="application/json"
                };
        }

        /// <summary>
        /// Called before an action method executes.
        /// </summary>
        /// <param name="filterContext">The filter context.</param>
        public override void OnActionExecuting(ActionExecutingContext filterContext)
        {
        }

        private object GetAsyncResult<T>(Func<Task<T>> taskFunc)
        {
            //Invoking the provider method on the same thread and then waiting on the task will block the thread
            //due to WebClient(used internally by the provider) using the same synchronization context.
            //The workaround here is to start a new task and by doing so run the WebClient call in a different thread.
            //The task needs to be marked as LongRunning to prevent the TaskFactory running it synchronously with a call
            //to TaskScheduler.TryExecuteTaskInline.
            return Task.Factory.StartNew(() => taskFunc().Result, TaskCreationOptions.LongRunning).Result;
        }

        private IEnumerable<KeyValueItem> KVPCollectionFromDictionary(Dictionary<string, string> dictionary)
        {
            if (dictionary == null)
                return null;

            List<KeyValueItem> result = new List<KeyValueItem>();
            foreach (var kvp in dictionary)
            {
                result.Add(new KeyValueItem { Key = kvp.Key, Value = kvp.Value });
            }

            return result;
        }
    }
}