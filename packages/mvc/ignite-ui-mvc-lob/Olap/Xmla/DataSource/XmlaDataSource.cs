using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using Infragistics.Olap.Core;
using Infragistics.Olap.Core.Data;
using Infragistics.Olap.Xmla.Core.OlapSchema;
#if TINYCLR
using System.ThreadingTasks;
using System.IGLinq;
using System.Runtime.CompilerServices;
#else
using System.Threading.Tasks;
using System.Linq;
using Infragistics.Olap.Xmla.Core.OlapSchema;
#endif

namespace Infragistics.Olap.Xmla
{
#if TINYCLR
    [ClientName("XmlaDataSourceImpl")]
#endif

#if WINFORMS
    internal class XmlaDataSourceInternal : MdxDataSourceInternal
#else
    internal class XmlaDataSource : MdxDataSource
#endif
    {
        /// <summary>
        /// Creates a new instance of the
        /// <see cref="Infragistics.Olap.Xmla.XmlaDataSource">XmlaDataSource</see>
        /// class.
        /// </summary>
        /// <param name="options">
        /// A
        /// <see cref="Infragistics.Olap.Xmla.XmlaDataSourceOptions">XmlaDataSourceOptions</see>
        /// instance.
        /// </param>
#if WINFORMS
        public XmlaDataSourceInternal(XmlaDataSourceOptions options) : base(options)
#else
        public XmlaDataSource(XmlaDataSourceOptions options) : base(options)
#endif
        {
            this.XmlaSourceOptions = options;
        }

        public XmlaDataSourceOptions XmlaSourceOptions { get; private set; }        

        protected override Task<IList<Cube>> LoadCubes(string catalogName)
        {
            IOlapDiscoverDataProvider provider = this.DataProviderFactory.CreateDataProvider();
            
            IList<KeyValueItem> restrictions = this.GetProviderDefaultRestrictions();
            this.EnsureEntryValue(restrictions, CubeRestrictions.CatalogName, catalogName);

            IList<KeyValueItem> properties = this.GetProviderDefaultProperties();            
            this.EnsureEntryValue(properties, XmlaDiscoverProperties.Catalog, catalogName);

            Task<IList<Cube>> task =
                provider.DiscoverCubesAsync(properties, restrictions)
                .ContinueWith(
                    (t) =>
                    {
                        this.Cubes = ToArrayListCollection(t.Result);
                        return (IList<Cube>)this.Cubes;
                    });
            return task;
        }

        protected override Task<IList<MeasureGroup>> LoadMeasureGroups()
        {
            string catalogName = this.Catalog.Name;
            string cubeName = this.Cube.Name;
            IOlapDiscoverDataProvider provider = this.DataProviderFactory.CreateDataProvider();
            
            IList<KeyValueItem> restrictions = this.GetProviderDefaultRestrictions();
            this.EnsureEntryValue(restrictions, MeasureGroupRestrictions.CatalogName, catalogName);
            this.EnsureEntryValue(restrictions, MeasureGroupRestrictions.CubeName, cubeName);

            IList<KeyValueItem> properties = this.GetProviderDefaultProperties();
            this.EnsureEntryValue(properties, XmlaDiscoverProperties.Catalog, catalogName);
            
            Task<IList<MeasureGroup>> task =
                provider.DiscoverMeasureGroupsAsync(properties, restrictions)
                    .ContinueWith(
                        (t) =>
                        {
                            this.MeasureGroups = ToArrayListCollection(t.Result);
                            return this.MeasureGroups;
                        });
            return task;
        }        

        protected override IOlapDataProviderFactory CreateOlapDataProviderFactory()
        {
            return new DefaultXmlaDataProviderFactory(this.XmlaSourceOptions.ServerUrl, this.XmlaSourceOptions.RequestOptions);
        }                

        public override IList<KeyValueItem> GetProviderDefaultProperties()
        {
            IList<KeyValueItem> properties = new List<KeyValueItem>();
            if (this.MdxSourceOptions.DiscoverProperties != null)
            {
                foreach (var kvp in this.MdxSourceOptions.DiscoverProperties)
                {
                    XmlaQueryProperty xmlaQueryProperty = new XmlaQueryProperty(kvp.Key, kvp.Value);
                    properties.Add(new KeyValueItem { Key = xmlaQueryProperty.PropertyName, Value = xmlaQueryProperty.Value });
                }
            }

            if (this.Catalog != null)
            {
                this.EnsureEntryValue(properties, XmlaDiscoverProperties.Catalog, this.Catalog.Name);
            }

            return properties;
        }
    }    

#if TINYCLR
    [System.Runtime.CompilerServices.WidgetModule("OlapDataSource")]
#endif
    public static class XmlaDiscoverProperties
    {
        public const string Catalog = "Catalog";
    }
}