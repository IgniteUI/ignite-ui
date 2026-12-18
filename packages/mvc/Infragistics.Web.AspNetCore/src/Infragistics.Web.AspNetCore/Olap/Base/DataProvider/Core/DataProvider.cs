using System.Collections.Generic;
using System.Xml.Linq;
using Infragistics.Olap.Core;
using Infragistics.Olap.Core.Data;
using Infragistics.Olap.Xmla.Core.DbSchema;
using Infragistics.Olap.Xmla.Core.OlapSchema;
using Infragistics.Olap.Xmla.Core.Serializer;

#if TINYCLR
using System.ThreadingTasks;
#else
using System.Threading.Tasks;
#endif

namespace Infragistics.Olap.Xmla.Core
{
    internal class XmlaDataProvider : Infragistics.Olap.Core.IXmlaDataProvider
    {
        private IXmlaConnection _xmlaConnection;
        private System.Action<IXmlaSoapMethod> _initXmlaMethod;

        public XmlaDataProvider(IXmlaConnection xmlaConnection,
            System.Action<IXmlaSoapMethod> initXmlaMethod)
        {
            this._xmlaConnection = xmlaConnection;
            this._initXmlaMethod = initXmlaMethod;
        }

        public Task<IEnumerable<Catalog>> DiscoverCatalogsAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions)
        {
            return DiscoverAsync(new DatabaseXmlTypeSerializer(), DbSchemaConstants.Catalogs, properties, restrictions);
        }

        public Task<IEnumerable<Cube>> DiscoverCubesAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions)
        {
            return DiscoverAsync(new CubeXmlTypeSerializer(), OlapSchemaConstants.Cubes, properties, restrictions);
        }

        public Task<IEnumerable<Dimension>> DiscoverDimensionsAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions)
        {
            return DiscoverAsync(new DimensionXmlTypeSerializer(), OlapSchemaConstants.Dimensions, properties, restrictions);
        }

        public Task<IEnumerable<Hierarchy>> DiscoverHierarchiesAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions)
        {
            return DiscoverAsync(new HierarchyXmlTypeSerializer(), OlapSchemaConstants.Hierarchies, properties, restrictions);
        }        

        public Task<IEnumerable<Level>> DiscoverLevelsAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions)
        {
            return DiscoverAsync(new LevelXmlTypeSerializer(), OlapSchemaConstants.Levels, properties, restrictions);
        }

        public Task<IEnumerable<Measure>> DiscoverMeasuresAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions)
        {
            return DiscoverAsync(new MeasureXmlTypeSerializer(), OlapSchemaConstants.Measures, properties, restrictions);
        }

        public Task<IEnumerable<MeasureGroup>> DiscoverMeasureGroupsAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions)
        {
            return DiscoverAsync(new MeasureGroupXmlTypeSerializer(), OlapSchemaConstants.MeasureGroups, properties, restrictions);
        }

        public Task<IEnumerable<MeasureGroupDimension>> DiscoverMeasureGroupDimensionsAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions)
        {
            return DiscoverAsync(new MeasureGroupDimensionXmlTypeSerializer(), OlapSchemaConstants.MeasureGroupDimensions, properties, restrictions);
        }

        public Task<IEnumerable<Member>> DiscoverMembersAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions)
        {
            return DiscoverAsync(new MemberXmlTypeSerializer(), OlapSchemaConstants.Members, properties, restrictions);
        }

        public Task<IEnumerable<Kpi>> DiscoverKpisAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions)
        {
            return DiscoverAsync(new KpiXmlTypeSerializer(), OlapSchemaConstants.Kpis, properties, restrictions);
        }

        public Task<Result> ExecuteStatementAsync(string statement, IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> parameters)
        {
            TaskCompletionSource<Result> tcs = new TaskCompletionSource<Result>();
            XmlaSoapWebClient<ExecuteResponseResult> client =
                this._xmlaConnection.GetXmlaSoapWebClient<ExecuteResponseResult>();
            //WORKAROUND: instantiating the ResultXmlTypeSerializer here instead of inside the lambda
            //because the subsetter will not recognize it as a required type and will not include it in the output
            ResultXmlTypeSerializer serializer = new ResultXmlTypeSerializer();
            client.RequestCompleted += (s, args) => this.ExecuteAsyncCompleted(serializer, args, tcs);

            XmlaSoapMethodExecute method = new XmlaSoapMethodExecute(statement);
            this.InitializeExecuteMethod(method, properties, parameters);

            client.RequestAsync(method);
            return tcs.Task;
        }

        private Task<IEnumerable<T>> DiscoverAsync<T>(IXmlTypeSerializer<T> serializer, string requestType, IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions)
        {
            TaskCompletionSource<IEnumerable<T>> tcs = new TaskCompletionSource<IEnumerable<T>>();
            XmlaSoapWebClient<DiscoverResponseResult> client =
                this._xmlaConnection.GetXmlaSoapWebClient<DiscoverResponseResult>();
            client.RequestCompleted += (s, args) => this.DiscoverAsyncCompleted(serializer, args, tcs);

            XmlaSoapMethodDiscover method = new XmlaSoapMethodDiscover(requestType);
            this.InitializeDiscoverMethod(method, properties, restrictions);

            client.RequestAsync(method);
            return tcs.Task;
        }

        private void InitializeDiscoverMethod(XmlaSoapMethodDiscover method, IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions)
        {
            if (restrictions != null)
            {
                foreach (var restriction in restrictions)
                {
                    // add request restrictions
                    method.Restrictions.Add(restriction.Key, restriction.Value);
                }
            }

            if (properties != null)
            {
                foreach (var property in properties)
                {
                    method.Properties.Add(new XmlaQueryProperty(property.Key, property.Value));
                }
            }

            // add additional properties added from user event listener
            if (this._initXmlaMethod != null)
            {
                this._initXmlaMethod(method);
            }
        }

        private void InitializeExecuteMethod(XmlaSoapMethodExecute method, IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> parameters)
        {
            if (parameters != null)
            {
                foreach (var restriction in parameters)
                {
                    // add request restrictions
                    //method.Parameters.Add(restriction.Key, restriction.Value);
                }
            }

            if (properties != null)
            {
                foreach (var property in properties)
                {
                    method.Properties.Add(new XmlaQueryProperty(property.Key, property.Value));
                }
            }

            // add additional properties added from user event listener
            if (this._initXmlaMethod != null)
            {
                this._initXmlaMethod(method);
            }
        }

        private void DiscoverAsyncCompleted<T>(
            IXmlTypeSerializer<T> ser,
            RequestCompletedEventArgs<DiscoverResponseResult> e,
            TaskCompletionSource<IEnumerable<T>> tcs)
        {
            if (e.Error != null)
            {
                tcs.SetException(e.Error);
            }
            else if (e.Cancelled)
            {
                tcs.SetCanceled();
            }
            else
            {
                try
                {
                    ArraySerializer arrSer = new ArraySerializer();
                    IEnumerable<T> x = arrSer.Deserialize(e.Result.Return, XName.Get("row", XmlaNamespace.Rowset), ser);
                    tcs.SetResult(x);
                }
                catch (System.Exception error)
                {
                    tcs.SetException(error);
                }
            }
        }

        private void ExecuteAsyncCompleted<T>(
            IXmlTypeSerializer<T> ser,
            RequestCompletedEventArgs<ExecuteResponseResult> e,
            TaskCompletionSource<T> tcs)
        {
            if (e.Error != null)
            {
                tcs.SetException(e.Error);
            }
            else if (e.Cancelled)
            {
                tcs.SetCanceled();
            }
            else
            {
                try
                {
                    T x = ser.Deserialize(e.Result.Return);
                    tcs.SetResult(x);
                }
                catch (System.Exception error)
                {
                    tcs.SetException(error);
                }
            }
        }
    }
}
