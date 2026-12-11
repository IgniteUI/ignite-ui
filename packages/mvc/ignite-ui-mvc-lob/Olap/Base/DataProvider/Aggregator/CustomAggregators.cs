using System;
using System.Collections;
using System.Collections.Generic;
#if TINYCLR
using System.IGLinq;
#else
using System.Linq;
#endif

namespace Infragistics.Olap
{
    /// <summary>
    /// Aggregator which operates over another aggregator and calculates the percentiges of each value over given total.
    /// </summary>
    public class PercentOfTotalAggregator : ICompoundAggregator
    {
        private List<IAggregator> _parts = new List<IAggregator>();
        private DoubleSumAggregator _aggregator = new DoubleSumAggregator();

        /// <summary>
        /// Gets a list of simple <see cref="IAggregator"/> instances.
        /// </summary>
        public List<IAggregator> Parts
        {
            get
            {
                return this._parts;
            }
        }

        /// <summary>
        /// Gets the identificator of this aggregator.
        /// </summary>
        /// <exception cref="NotImplementedException"></exception>
        public string Identity
        {
            get { throw new NotImplementedException(); }
        }

        /// <summary>
        /// Evaluates a complex aggregation value.
        /// </summary>
        /// <param name="totalsCache">List of cached <see cref="IAggregationResult"/> evaluated as total for each <see cref="IAggregator"/> found in <see cref="Parts"/> collection.</param>
        /// <param name="cellsCache">List of cached <see cref="IAggregationResult"/> evaluated for particular cell for each <see cref="IAggregator"/> found in <see cref="Parts"/> collection.</param>
        /// <returns>The result of aggregation.</returns>
        public IAggregationResult Evaluate(IList<IAggregationResult> totalsCache, IList<IAggregationResult> cellsCache)
        {
            int partsCount = this.Parts.Count;
            if (partsCount != 1 || partsCount != totalsCache.Count || partsCount != cellsCache.Count)
            {
                throw new InvalidOperationException();
            }

            IAggregationResult totalAggregationResult = totalsCache[0];
            IAggregationResult cellAggregationResult = cellsCache[0];

            double totalValue = totalAggregationResult == null ? 0 : Convert.ToDouble(totalAggregationResult.Value);
            double cellValue = cellAggregationResult == null ? 0 : Convert.ToDouble(cellAggregationResult.Value);

            double result = cellValue / totalValue * 100;

            return new SingleResult<double>(result);
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="aggregateable">The <see cref="IAggregateable"/> which this <see cref="IAggregator"/> operates with.</param>
        /// <param name="items">The aggregated items.</param>
        /// <returns>The recalcualted result of aggregation.</returns>
        IAggregationResult IAggregator.Evaluate(IAggregationResult oldResult, IAggregateable aggregateable, IEnumerable items)
        {
            return this._aggregator.Evaluate(oldResult, aggregateable, items);
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>
        public IAggregationResult Evaluate(IAggregationResult oldResult, object value)
        {
            return this._aggregator.Evaluate((oldResult as IAggregationResult<double, double>), (double)value);
        }
    }

    /// <summary>
    /// Evaluates the average value of children items for particular parent member.
    /// </summary>
    public class AverageOfChildrenAggregator : ICompoundAggregator
    {
        private List<IAggregator> _parts = new List<IAggregator>();
        private int _callsCount;

        #region Properties

        /// <summary>
        /// Gets a list of simple <see cref="IAggregator"/> instances.
        /// </summary>
        public List<IAggregator> Parts
        {
            get { return this._parts; }
        }

        /// <summary>
        /// Gets the identificator of this aggregator.
        /// </summary>
        /// <exception cref="NotImplementedException"></exception>
        public string Identity
        {
            get { throw new NotImplementedException(); }
        }

        #endregion // Properties

        /// <summary>
        /// Evaluates a complex aggregation value.
        /// </summary>
        /// <param name="totalsCache">List of cached <see cref="IAggregationResult"/> evaluated as total for each <see cref="IAggregator"/> found in <see cref="Parts"/> collection.</param>
        /// <param name="cellsCache">List of cached <see cref="IAggregationResult"/> evaluated for particular cell for each <see cref="IAggregator"/> found in <see cref="Parts"/> collection.</param>
        /// <returns>The result of aggregation.</returns>
        public IAggregationResult Evaluate(IList<IAggregationResult> totalsCache, IList<IAggregationResult> cellsCache)
        {
            int partsCount = this.Parts.Count;
            if (partsCount != 1 || partsCount != totalsCache.Count || partsCount != cellsCache.Count)
            {
                throw new InvalidOperationException();
            }

            IAggregationResult totalAggregationResult = totalsCache[0];
            IAggregationResult cellAggregationResult = cellsCache[0];

            int totalValue = totalAggregationResult == null ? 0 : (int)totalAggregationResult.Value;
            int cellValue = cellAggregationResult == null ? 0 : (int)cellAggregationResult.Value;

            if (totalValue != cellValue)
            {
                if (cellAggregationResult != null)
                {
                    this._callsCount++;
                }

                return cellAggregationResult;
            }

            double resultValue;
            if (this._callsCount > 0)
            {
                resultValue = (double)totalValue / this._callsCount;
                this._callsCount = 0;
            }
            else
            {
                resultValue = totalValue;
            }

            AverageValue<double> averageValue = new AverageValue<double>();
            averageValue.IncreaseWith(resultValue, this.Sum);

            AverageResult<double> averageResult = new AverageResult<double>(averageValue.Result, averageValue);
            return averageResult;
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="aggregateable">The <see cref="IAggregateable"/> which this <see cref="IAggregator"/> operates with.</param>
        /// <param name="items">The aggregated items.</param>
        /// <returns>The recalcualted result of aggregation.</returns>
        /// <exception cref="NotImplementedException"></exception>
        public IAggregationResult Evaluate(IAggregationResult oldResult, IAggregateable aggregateable, IEnumerable items)
        {
            throw new NotImplementedException();
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>
        /// <exception cref="NotImplementedException"></exception>
        public IAggregationResult Evaluate(IAggregationResult oldResult, object value)
        {
            throw new NotImplementedException();
        }

        private decimal? Sum(double value, decimal? sum)
        {
            return (decimal)value + sum;
        }
    }

    /// <summary>
    /// Evaluates the most frequent string value over given sequence.
    /// </summary>
    public class TopCountOfStringAggregator : TopCountAggregator<string>
    {
    }

    /// <summary>
    /// Evaluates the most frequent item of specified type over given sequence.
    /// </summary>
    /// <typeparam name="T">The type of the aggregated value.</typeparam>
    public class TopCountAggregator<T> : IAggregator<T, TopCountCache<T>>
    {
        /// <summary>
        /// Gets or sets the identificator of this aggregator.
        /// </summary>
        public string Identity
        {
            get; set;
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="aggregateable">The <see cref="IAggregateable"/> which this <see cref="IAggregator"/> operates with.</param>
        /// <param name="items">The aggregated items.</param>
        /// <returns>The recalcualted result of aggregation.</returns>
        public IAggregationResult<T, TopCountCache<T>> Evaluate(IAggregationResult<T, TopCountCache<T>> oldResult, IAggregateable aggregateable, IEnumerable items)
        {
            TopCountResult<T> result = new TopCountResult<T>();
            foreach (var item in items)
            {
                T value = (T)aggregateable.GetValue(item);
                result.Cache.AddCount(value);
            }

            return result;
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="aggregateable">The <see cref="IAggregateable"/> which this <see cref="IAggregator"/> operates with.</param>
        /// <param name="items">The aggregated items.</param>
        /// <returns>The recalcualted result of aggregation.</returns>
        public IAggregationResult Evaluate(IAggregationResult oldResult, IAggregateable aggregateable, IEnumerable items)
        {
            return this.Evaluate((oldResult as TopCountResult<T>), aggregateable, items);
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>
        public IAggregationResult<T, TopCountCache<T>> Evaluate(IAggregationResult<T, TopCountCache<T>> oldResult, T value)
        {
            throw new NotImplementedException();
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>
        public IAggregationResult Evaluate(IAggregationResult oldResult, object value)
        {
            throw new NotImplementedException();
        }
    }

    /// <summary>
    /// Represents the result produced by evaluation of <see cref="TopCountAggregator{T}"/>.
    /// </summary>
    /// <typeparam name="T">The type of the aggregated imput values.</typeparam>
    public class TopCountResult<T> : IAggregationResult<T, TopCountCache<T>>
    {
        private TopCountCache<T> _cache;

        /// <summary>
        /// Initializes a new instance of the <see cref="TopCountResult&lt;T&gt;"/> class.
        /// </summary>
        public TopCountResult()
        {
            this._cache = new TopCountCache<T>();
        }

        /// <summary>
        /// Gets the instance of 
        /// </summary>
        public TopCountCache<T> Cache
        {
            get
            {
                return this._cache;
            }
        }

        /// <summary>
        /// Gets or sets the value of the aggregation.
        /// </summary>
        public T Value
        {
            get
            {
                return this.Cache.TopItem;
            }

            set
            {
                throw new NotImplementedException();
            }
        }

        object IAggregationResult.Value
        {
            get
            {
                return this.Value;
            }
        }

        object IAggregationResult.Cache
        {
            get
            {
                return this.Cache;
            }
        }
    }

    /// <summary>
    /// Represents cache storage for the aggregated values.
    /// </summary>
    /// <typeparam name="T">The type of the aggregated values.</typeparam>
    public class TopCountCache<T>
    {
        private IDictionary<T, int> _itemsCache = new Dictionary<T, int>();

        /// <summary>
        /// Gets the value of the most frequent item.
        /// </summary>
        public T TopItem
        {
            get
            {
                int maxValue = this._itemsCache.Max(kvp => kvp.Value);
                return this._itemsCache.Where(kvp => kvp.Value == maxValue).First().Key;
            }
        }

        /// <summary>
        /// Adds new value to the cache collection.
        /// </summary>
        /// <param name="item">The value to add.</param>
        public void AddCount(T item)
        {
            ValueType value = item as ValueType;
            if (value == null && item == null)
            {
                return;
            }

            if (!this._itemsCache.ContainsKey(item))
            {
                this._itemsCache.Add(item, 1);
            }
            else
            {
                this._itemsCache[item]++;
            }
        }
    }

    /// <summary>
    /// Represents an empty aggregator,
    /// </summary>
    public class EmptyAggregator : IAggregator
    {
        private static EmptyAggregationResult _emptyResult = new EmptyAggregationResult();
        
        /// <summary>
        /// Gets the identificator of this aggregator.
        /// </summary>
        public string Identity
        {
            get { throw new NotImplementedException(); }
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="aggregateable">The <see cref="IAggregateable"/> which this <see cref="IAggregator"/> operates with.</param>
        /// <param name="items">The aggregated items.</param>
        /// <returns>Always returns an <see cref="EmptyAggregationResult"/>.</returns>
        public IAggregationResult Evaluate(IAggregationResult oldResult, IAggregateable aggregateable, IEnumerable items)
        {
            return _emptyResult;
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>Always returns an <see cref="EmptyAggregationResult"/>.</returns>
        public IAggregationResult Evaluate(IAggregationResult oldResult, object value)
        {
            return _emptyResult;
        }
    }

    /// <summary>
    /// Represents an empty aggregation result.
    /// </summary>
    public class EmptyAggregationResult : IAggregationResult
    {
        /// <summary>
        /// Gets the value of the aggregation.
        /// </summary>
        /// <value>This value is always <c>null</c></value>
        public object Value
        {
            get { return null; }
        }

        /// <summary>
        /// Gets the instance of the cache object which the <see cref="IAggregator"/> operates with.
        /// </summary>
        /// <value>This value is always <c>null</c></value>
        public object Cache
        {
            get { return null; }
        }
    }
}
