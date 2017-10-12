using Infragistics.Olap.Core;
using Infragistics.Olap.Core.Data;
using System.Collections.Generic;
using System;
using System.Net;
using System.Net.Http;
using System.Net.Http.Headers;
using Microsoft.AspNetCore.Mvc;


#if TINYCLR
using System.ThreadingTasks;
#else
using System.Threading.Tasks;
#endif

namespace Infragistics.Olap.Xmla
{
    internal class RemoteXmlaDataProvder : IXmlaDataProvider
    {
        private string _serverUrl;
        private ICredentials _credentials;
        private IRemoteRequestSerializer _requestSerializer;
        private IRemoteResponseSerializer _responseSerializer;

        public RemoteXmlaDataProvder(
            string serverUrl, 
            ICredentials credentials,
            IRemoteRequestSerializer requestSerializer,
            IRemoteResponseSerializer responseSerializer)
        {
            this._serverUrl = serverUrl;
            this._credentials = credentials;
            this._requestSerializer = requestSerializer;
            this._responseSerializer = responseSerializer;
        }

        public Task<IEnumerable<Catalog>> DiscoverCatalogsAsync(
            IEnumerable<KeyValueItem> properties, 
            IEnumerable<KeyValueItem> restrictions)
        {
            //WORKAROUND: required due to a bug for 'this' withing nested functions in the translator
            var responseSerializer = this._responseSerializer;
            return this.SendRequest(RemoteRequestType.DiscoverCatalogs, properties, restrictions, null, null)
                .ContinueWith(t =>
                    {
                        return (IEnumerable<Catalog>)responseSerializer.DeserializeResponse(
                            t.Result, 
                            RemoteRequestType.DiscoverCatalogs);
                    });
        }

        public Task<IEnumerable<Cube>> DiscoverCubesAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions)
        {
            //WORKAROUND: required due to a bug for 'this' withing nested functions in the translator
            var responseSerializer = this._responseSerializer;
            return this.SendRequest(RemoteRequestType.DiscoverCubes, properties, restrictions, null, null)
                .ContinueWith(t =>
                {
                    return (IEnumerable<Cube>)responseSerializer.DeserializeResponse(
                        t.Result,
                        RemoteRequestType.DiscoverCubes);
                });
        }

        public Task<IEnumerable<Dimension>> DiscoverDimensionsAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions)
        {
            //WORKAROUND: required due to a bug for 'this' withing nested functions in the translator
            var responseSerializer = this._responseSerializer;
            return this.SendRequest(RemoteRequestType.DiscoverDimensions, properties, restrictions, null, null)
                .ContinueWith(t =>
                {
                    return (IEnumerable<Dimension>)responseSerializer.DeserializeResponse(
                        t.Result,
                        RemoteRequestType.DiscoverDimensions);
                });
        }

        public Task<IEnumerable<Hierarchy>> DiscoverHierarchiesAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions)
        {
            //WORKAROUND: required due to a bug for 'this' withing nested functions in the translator
            var responseSerializer = this._responseSerializer;
            return this.SendRequest(RemoteRequestType.DiscoverHierarchies, properties, restrictions, null, null)
                .ContinueWith(t =>
                {
                    return (IEnumerable<Hierarchy>)responseSerializer.DeserializeResponse(
                        t.Result,
                        RemoteRequestType.DiscoverHierarchies);
                });
        }

        public Task<IEnumerable<Level>> DiscoverLevelsAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions)
        {
            //WORKAROUND: required due to a bug for 'this' withing nested functions in the translator
            var responseSerializer = this._responseSerializer;
            return this.SendRequest(RemoteRequestType.DiscoverLevels, properties, restrictions, null, null)
                .ContinueWith(t =>
                {
                    return (IEnumerable<Level>)responseSerializer.DeserializeResponse(
                        t.Result,
                        RemoteRequestType.DiscoverLevels);
                });
        }

        public Task<IEnumerable<Measure>> DiscoverMeasuresAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions)
        {
            //WORKAROUND: required due to a bug for 'this' withing nested functions in the translator
            var responseSerializer = this._responseSerializer;
            return this.SendRequest(RemoteRequestType.DiscoverMeasures, properties, restrictions, null, null)
                .ContinueWith(t =>
                {
                    return (IEnumerable<Measure>)responseSerializer.DeserializeResponse(
                        t.Result,
                        RemoteRequestType.DiscoverMeasures);
                });
        }

        public Task<IEnumerable<MeasureGroup>> DiscoverMeasureGroupsAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions)
        {
            //WORKAROUND: required due to a bug for 'this' withing nested functions in the translator
            var responseSerializer = this._responseSerializer;
            return this.SendRequest(RemoteRequestType.DiscoverMeasureGroups, properties, restrictions, null, null)
                .ContinueWith(t =>
                {
                    return (IEnumerable<MeasureGroup>)responseSerializer.DeserializeResponse(
                        t.Result,
                        RemoteRequestType.DiscoverMeasureGroups);
                });
        }

        public Task<IEnumerable<MeasureGroupDimension>> DiscoverMeasureGroupDimensionsAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions)
        {
            //WORKAROUND: required due to a bug for 'this' withing nested functions in the translator
            var responseSerializer = this._responseSerializer;
            return this.SendRequest(RemoteRequestType.DiscoverMeasureGroupDimensions, properties, restrictions, null, null)
                .ContinueWith(t =>
                {
                    return (IEnumerable<MeasureGroupDimension>)responseSerializer.DeserializeResponse(
                        t.Result,
                        RemoteRequestType.DiscoverMeasureGroupDimensions);
                });
        }

        public Task<IEnumerable<Member>> DiscoverMembersAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions)
        {
            //WORKAROUND: required due to a bug for 'this' withing nested functions in the translator
            var responseSerializer = this._responseSerializer;
            return this.SendRequest(RemoteRequestType.DiscoverMembers, properties, restrictions, null, null)
                .ContinueWith(t =>
                {
                    return (IEnumerable<Member>)responseSerializer.DeserializeResponse(
                        t.Result,
                        RemoteRequestType.DiscoverMembers);
                });
        }

        public Task<IEnumerable<Kpi>> DiscoverKpisAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions)
        {
            //WORKAROUND: required due to a bug for 'this' withing nested functions in the translator
            var responseSerializer = this._responseSerializer;
            return this.SendRequest(RemoteRequestType.DiscoverKpis, properties, restrictions, null, null)
                .ContinueWith(t =>
                {
                    return (IEnumerable<Kpi>)responseSerializer.DeserializeResponse(
                        t.Result,
                        RemoteRequestType.DiscoverKpis);
                });
        }

        public Task<Result> ExecuteStatementAsync(string statement, IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> parameters)
        {
            //WORKAROUND: required due to a bug for 'this' withing nested functions in the translator
            var responseSerializer = this._responseSerializer;
            return this.SendRequest(RemoteRequestType.ExecuteStatement, properties, null, parameters, statement)
                .ContinueWith(t =>
                {
                    return (Result)responseSerializer.DeserializeResponse(
                        t.Result,
                        RemoteRequestType.ExecuteStatement);
                });
        }

        private Task<string> SendRequest(
            RemoteRequestType type,
            IEnumerable<KeyValueItem> properties,
            IEnumerable<KeyValueItem> restrictions,
            IEnumerable<KeyValueItem> parameters,
            string statement)
        {           
    
            HttpClient httpClient = new HttpClient()
            {
               
            };
           
            string requestData = this._requestSerializer.SerializeRequest(
                new RemoteRequest
                {
                    Type = type,
                    Properties = DictionaryFromKVPCollection(properties),
                    Restrictions = DictionaryFromKVPCollection(restrictions),
                    Parameters = DictionaryFromKVPCollection(parameters),
                    Statement = statement
                });

            TaskCompletionSource<string> tcs = new TaskCompletionSource<string>();

           // httpClient.UploadStringCompleted += UploadStringAsyncCompleted;
            httpClient.GetStringAsync(this._serverUrl);

            return tcs.Task;
        }

        //private void UploadStringAsyncCompleted(object sender, UploadStringCompletedEventArgs e)
        //{
        //    TaskCompletionSource<string> tcs = (TaskCompletionSource<string>)e.UserState;

        //    if (e.Cancelled)
        //    {
        //        tcs.SetCanceled();
        //    }
        //    else if (e.Error != null)
        //    {
        //        tcs.SetException(e.Error);
        //    }
        //    else
        //    {
        //        tcs.SetResult(e.Result);
        //    }
        //}

        private Dictionary<string, string> DictionaryFromKVPCollection(IEnumerable<KeyValueItem> collection)
        {
            if (collection == null)
                return null;

            Dictionary<string, string> dict = new Dictionary<string, string>();
            foreach (var item in collection)
            {
                dict.Add(item.Key, item.Value);
            }

            return dict;
        }
    }
}
