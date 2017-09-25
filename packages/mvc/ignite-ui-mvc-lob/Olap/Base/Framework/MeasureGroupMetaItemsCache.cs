using System.Collections.Generic;
using Infragistics.Olap.Core.Data;

namespace Infragistics.Olap.Core
{

#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
#endif

    internal class MeasureGroupMetaItemsCache
    {
        private IDictionary<string, IEnumerable<Dimension>> _measureGroupDimensions;
        private IDictionary<string, IEnumerable<Measure>> _measureGroupMeasures;
        private IDictionary<string, IEnumerable<Kpi>> _measureGroupKpis;
        private IEnumerable<MeasureGroupDimension> _measureGroupDimensionsCollection;
        private IEnumerable<Dimension> _dimensions;
        private IEnumerable<Measure> _measures;
        private IEnumerable<Kpi> _kpis;

        public MeasureGroupMetaItemsCache(IEnumerable<Dimension> dimensions, IEnumerable<Measure> measures, IEnumerable<Kpi> kpis, IEnumerable<MeasureGroupDimension> measureGroupDimensions)
        {
            this._measureGroupDimensions = new Dictionary<string, IEnumerable<Dimension>>();
            this._measureGroupMeasures = new Dictionary<string, IEnumerable<Measure>>();
            this._measureGroupKpis = new Dictionary<string, IEnumerable<Kpi>>();
            this._measureGroupDimensionsCollection = measureGroupDimensions;
            this._dimensions = dimensions;
            this._measures = measures;
            this._kpis = kpis;
        }

        public IEnumerable<Dimension> GetMeasureGroupDimensions(string measureGroupName)
        {
            IEnumerable<Dimension> measureGroupDimensions;
            if (!this._measureGroupDimensions.TryGetValue(measureGroupName, out measureGroupDimensions))
            {
                IList<string> dimensionNames = new List<string>();
                foreach (MeasureGroupDimension measureGroupDimension in this._measureGroupDimensionsCollection)
                {
                    if (measureGroupDimension.MeasureGroupName == measureGroupName)
                    {
                        dimensionNames.Add(measureGroupDimension.DimensionUniqueName);
                    }
                }

                IList<Dimension> dimensions = new List<Dimension>();
                foreach (Dimension dimension in this._dimensions)
                {
                    if (dimensionNames.Contains(dimension.UniqueName) || dimension.DimensionType == DimensionType.Measure)
                    {
                        dimensions.Add(dimension);
                    }
                }

                this._measureGroupDimensions.Add(measureGroupName, dimensions);
                measureGroupDimensions = dimensions;
            }

            return measureGroupDimensions;
        }

        public IEnumerable<Measure> GetMeasureGroupMeasures(string measureGroupName)
        {
            IEnumerable<Measure> measureGroupMeasures;
            if (!this._measureGroupMeasures.TryGetValue(measureGroupName, out measureGroupMeasures))
            {
                IList<Measure> measures = new List<Measure>();
                foreach (Measure measure in this._measures)
                {
                    if (measure.MeasureGroupName == measureGroupName)
                    {
                        measures.Add(measure);
                    }
                }

                this._measureGroupMeasures.Add(measureGroupName, measures);
                measureGroupMeasures = measures;
            }

            return measureGroupMeasures;
        }

        public IEnumerable<Kpi> GetMeasureGroupKpis(string measureGroupName)
        {
            IEnumerable<Kpi> measureGroupKpis;
            if (!this._measureGroupKpis.TryGetValue(measureGroupName, out measureGroupKpis))
            {
                IList<Kpi> kpis = new List<Kpi>();
                foreach (Kpi kpi in this._kpis)
                {
                    if (kpi.MeasureGroupName == measureGroupName)
                    {
                        kpis.Add(kpi);
                    }
                }

                this._measureGroupKpis.Add(measureGroupName, kpis);
                measureGroupKpis = kpis;
            }

            return measureGroupKpis;
        }
    }
}
