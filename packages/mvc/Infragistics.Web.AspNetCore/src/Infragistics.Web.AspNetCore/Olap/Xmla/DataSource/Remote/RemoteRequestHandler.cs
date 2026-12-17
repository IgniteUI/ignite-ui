using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading.Tasks;
using Infragistics.Olap.Core;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Infragistics.Olap
{
    /// <summary>
    /// Answers the requests that the client's igOlapXmlaDataSource sends to a remote provider (its isRemote option), with
    /// the data of an OLAP data provider. Used by the action attributes of the providers.
    /// </summary>
    internal static class RemoteRequestHandler
    {
        /// <summary>
        /// Reads the request, asks the provider and returns the response as a JSON result.
        /// </summary>
        /// <param name="httpRequest">The HTTP request, with the client's request in its body.</param>
        /// <param name="provider">The provider of the data.</param>
        /// <param name="requestSerializer">The serializer of the requests, or null for the default one.</param>
        /// <param name="responseSerializer">The serializer of the responses, or null for the default one.</param>
        public static async Task<IActionResult> HandleAsync<TProvider>(
            HttpRequest httpRequest,
            TProvider provider,
            IRemoteRequestSerializer requestSerializer,
            IRemoteResponseSerializer responseSerializer)
            where TProvider : IOlapDiscoverDataProvider, IOlapExecuteCommandProvider
        {
            string requestData;
            using (StreamReader reader = new StreamReader(httpRequest.Body))
            {
                // Asynchronously: Kestrel and IIS refuse synchronous I/O by default (AllowSynchronousIO).
                requestData = await reader.ReadToEndAsync();
            }

            RemoteRequest request = (requestSerializer ?? new JsonRemoteRequestSerializer()).DeserializeRequest(requestData);
            object result = await GetResultAsync(request, provider);
            if (result == null)
            {
                return new StatusCodeResult(StatusCodes.Status400BadRequest);
            }

            return new ContentResult
            {
                Content = (responseSerializer ?? new JsonRemoteResponseSerializer()).SerializeResponse(result, request.Type),
                ContentType = "application/json"
            };
        }

        private static async Task<object> GetResultAsync<TProvider>(RemoteRequest request, TProvider provider)
            where TProvider : IOlapDiscoverDataProvider, IOlapExecuteCommandProvider
        {
            switch (request.Type)
            {
                case RemoteRequestType.DiscoverCatalogs:
                    return await provider.DiscoverCatalogsAsync(
                        ToKeyValueItems(request.Properties),
                        ToKeyValueItems(request.Restrictions));
                case RemoteRequestType.DiscoverCubes:
                    return await provider.DiscoverCubesAsync(
                        ToKeyValueItems(request.Properties),
                        ToKeyValueItems(request.Restrictions));
                case RemoteRequestType.DiscoverDimensions:
                    return await provider.DiscoverDimensionsAsync(
                        ToKeyValueItems(request.Properties),
                        ToKeyValueItems(request.Restrictions));
                case RemoteRequestType.DiscoverHierarchies:
                    return await provider.DiscoverHierarchiesAsync(
                        ToKeyValueItems(request.Properties),
                        ToKeyValueItems(request.Restrictions));
                case RemoteRequestType.DiscoverLevels:
                    return await provider.DiscoverLevelsAsync(
                        ToKeyValueItems(request.Properties),
                        ToKeyValueItems(request.Restrictions));
                case RemoteRequestType.DiscoverMeasures:
                    return await provider.DiscoverMeasuresAsync(
                        ToKeyValueItems(request.Properties),
                        ToKeyValueItems(request.Restrictions));
                case RemoteRequestType.DiscoverMeasureGroups:
                    return await provider.DiscoverMeasureGroupsAsync(
                        ToKeyValueItems(request.Properties),
                        ToKeyValueItems(request.Restrictions));
                case RemoteRequestType.DiscoverMeasureGroupDimensions:
                    return await provider.DiscoverMeasureGroupDimensionsAsync(
                        ToKeyValueItems(request.Properties),
                        ToKeyValueItems(request.Restrictions));
                case RemoteRequestType.DiscoverMembers:
                    return await provider.DiscoverMembersAsync(
                        ToKeyValueItems(request.Properties),
                        ToKeyValueItems(request.Restrictions));
                case RemoteRequestType.DiscoverKpis:
                    return await provider.DiscoverKpisAsync(
                        ToKeyValueItems(request.Properties),
                        ToKeyValueItems(request.Restrictions));
                case RemoteRequestType.ExecuteStatement:
                    return await provider.ExecuteStatementAsync(
                        request.Statement,
                        ToKeyValueItems(request.Properties),
                        ToKeyValueItems(request.Parameters));
                default:
                    return null;
            }
        }

        private static IEnumerable<KeyValueItem> ToKeyValueItems(Dictionary<string, string> dictionary)
        {
            return dictionary?.Select(item => new KeyValueItem { Key = item.Key, Value = item.Value }).ToList();
        }
    }
}
