using System;
using System.Collections;

namespace Infragistics.Olap
{
    #region AverageAggregators

    /// <summary>
    /// Calculates the average over a specified sequence.
    /// </summary>
    /// <typeparam name="T">The type of the input values this aggregator operates with.</typeparam>
    public abstract class AverageAggregator<T> : IAggregator<decimal?, AverageValue<T>, T>
    {
        /// <summary>
        /// Gets or sets the identificator of this aggregator.
        /// </summary>
        public string Identity
        {
            get;
            set;
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="aggregateable">The <see cref="IAggregateable"/> which this <see cref="IAggregator"/> operates with.</param>
        /// <param name="items">The aggregated items.</param>
        /// <returns>The recalcualted result of aggregation.</returns>
        public IAggregationResult<decimal?, AverageValue<T>> Evaluate(IAggregationResult<decimal?, AverageValue<T>> oldResult, IAggregateable aggregateable, IEnumerable items)
        {
            AverageValue<T> avgValue = new AverageValue<T>();

            foreach (var dataItem in items)
            {
                object value = aggregateable.GetValue(dataItem);
                if (value == null)
                {
                    continue;
                }

                avgValue.IncreaseWith((T)value, this.Sum);                    
            }

            return new AverageResult<T>(avgValue.Result, avgValue);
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
            return this.Evaluate((IAggregationResult<decimal?, AverageValue<T>>)oldResult, aggregateable, items);
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>
        public IAggregationResult<decimal?, AverageValue<T>> Evaluate(IAggregationResult<decimal?, AverageValue<T>> oldResult, T value)
        {
            if (oldResult == null)
            {
                AverageValue<T> result = new AverageValue<T>();
                result.IncreaseWith(value, this.Sum);

                return new AverageResult<T>(result.Result, result);
            }

            //TK - jquery
            AverageValue<T> cache = oldResult.Cache;

            cache.IncreaseWith(value, this.Sum);
            return oldResult;
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>
        public IAggregationResult Evaluate(IAggregationResult oldResult, object value)
        {
            return this.Evaluate((oldResult as IAggregationResult<double, AverageValue<T>>), (T)value);
        }

        /// <summary>
        /// Calculates the value2 of two values.
        /// </summary>
        /// <param name="value1">The first value.</param>
        /// <param name="value2">The second value.</param>
        /// <returns>The result of value2 operation executed over the input parameters.</returns>
        public abstract decimal? Sum(T value1, decimal? value2);        
    }

    /// <summary>
    /// Calculates the average over a specified sequence.
    /// </summary>
    public class Int16AverageAggregator : AverageAggregator<short>
    {
        /// <summary>
        /// Calculates the value2 of two values.
        /// </summary>
        /// <param name="value1">The first value.</param>
        /// <param name="value2">The second value.</param>
        /// <returns>The result of value2 operation executed over the input parameters.</returns>
        public override decimal? Sum(short value1, decimal? value2)
        {
            if (!value2.HasValue)
            {
                return value1;
            }
            return (value1 + value2);
        }
    }

    /// <summary>
    /// Calculates the average over a specified sequence.
    /// </summary>
    public class Int32AverageAggregator : AverageAggregator<int>
    {
        /// <summary>
        /// Calculates the value2 of two values.
        /// </summary>
        /// <param name="value1">The first value.</param>
        /// <param name="value2">The second value.</param>
        /// <returns>The result of value2 operation executed over the input parameters.</returns>
        public override decimal? Sum(int value1, decimal? value2)
        {
            if (!value2.HasValue)
            {
                return value1;
            }
            return value1 + value2;
        }
    }

    /// <summary>
    /// Calculates the average over a specified sequence.
    /// </summary>
    public class Int64AverageAggregator : AverageAggregator<long>
    {
        /// <summary>
        /// Calculates the value2 of two values.
        /// </summary>
        /// <param name="value1">The first value.</param>
        /// <param name="value2">The second value.</param>
        /// <returns>The result of value2 operation executed over the input parameters.</returns>
        public override decimal? Sum(long value1, decimal? value2)
        {
            if (!value2.HasValue)
            {
                return value1;
            }
            return value1 + value2;
        }
    }

    /// <summary>
    /// Calculates the average over a specified sequence.
    /// </summary>
    public class DoubleAverageAggregator : AverageAggregator<double>
    {
        /// <summary>
        /// Calculates the value2 of two values.
        /// </summary>
        /// <param name="value1">The first value.</param>
        /// <param name="value2">The second value.</param>
        /// <returns>The result of value2 operation executed over the input parameters.</returns>
        public override decimal? Sum(double value1, decimal? value2)
        {
            if (!value2.HasValue)
            {
                return (decimal)value1;
            }
            return (decimal)value1 + value2;
        }
    }

    /// <summary>
    /// Calculates the average over a specified sequence.
    /// </summary>
    public class FloatAverageAggregator : AverageAggregator<float>
    {
        /// <summary>
        /// Calculates the value2 of two values.
        /// </summary>
        /// <param name="value1">The first value.</param>
        /// <param name="value2">The second value.</param>
        /// <returns>The result of value2 operation executed over the input parameters.</returns>
        public override decimal? Sum(float value1, decimal? value2)
        {
            if (!value2.HasValue)
            {
                return (decimal)value1;
            }
            return (decimal)value1 + value2;
        }
    }

    /// <summary>
    /// Calculates the average over a specified sequence.
    /// </summary>
    public class DecimalAverageAggregator : AverageAggregator<decimal>
    {
        /// <summary>
        /// Calculates the value2 of two values.
        /// </summary>
        /// <param name="value1">The first value.</param>
        /// <param name="value2">The second value.</param>
        /// <returns>The result of value2 operation executed over the input parameters.</returns>
        public override decimal? Sum(decimal value1, decimal? value2)
        {
            if (!value2.HasValue)
            {
                return value1;
            }
            return value1 + value2;
        }
    }

    /// <summary>
    /// Calculates the average over a specified sequence.
    /// </summary>
    public class NullableInt16AverageAggregator : AverageAggregator<short?>
    {
        /// <summary>
        /// Calculates the value2 of two values.
        /// </summary>
        /// <param name="value1">The first value.</param>
        /// <param name="value2">The second value.</param>
        /// <returns>The result of value2 operation executed over the input parameters.</returns>
        public override decimal? Sum(short? value1, decimal? value2)
        {
            if (value1 == null)
            {
                return value2;
            }

            if (value2 == null)
            {
                return value1;
            }

            return (value1 + value2);
        }
    }

    /// <summary>
    /// Calculates the average over a specified sequence.
    /// </summary>
    public class NullableInt32AverageAggregator : AverageAggregator<int?>
    {        
        /// <summary>
        /// Calculates the value2 of two values.
        /// </summary>
        /// <param name="value1">The first value.</param>
        /// <param name="value2">The second value.</param>
        /// <returns>The result of value2 operation executed over the input parameters.</returns>
        public override decimal? Sum(int? value1, decimal? value2)
        {
            if (value1 == null)
            {
                return value2;
            }

            if (value2 == null)
            {
                return value1;
            }

            return value1 + value2;
        }
    }

    /// <summary>
    /// Calculates the average over a specified sequence.
    /// </summary>
    public class NullableInt64AverageAggregator : AverageAggregator<long?>
    {
        /// <summary>
        /// Calculates the value2 of two values.
        /// </summary>
        /// <param name="value1">The first value.</param>
        /// <param name="value2">The second value.</param>
        /// <returns>The result of value2 operation executed over the input parameters.</returns>
        public override decimal? Sum(long? value1, decimal? value2)
        {
            if (value1 == null)
            {
                return value2;
            }

            if (value2 == null)
            {
                return value1;
            }

            return value1 + value2;
        }
    }

    /// <summary>
    /// Calculates the average over a specified sequence.
    /// </summary>
    public class NullableDoubleAverageAggregator : AverageAggregator<double?>
    {
        /// <summary>
        /// Calculates the value2 of two values.
        /// </summary>
        /// <param name="value1">The first value.</param>
        /// <param name="value2">The second value.</param>
        /// <returns>The result of value2 operation executed over the input parameters.</returns>
        public override decimal? Sum(double? value1, decimal? value2)
        {
            if (value1 == null)
            {
                return value2;
            }

            if (value2 == null)
            {
                return (decimal)value1.Value;
            }

            return (decimal)value1.Value + value2.Value;
        }
    }

    /// <summary>
    /// Calculates the average over a specified sequence.
    /// </summary>
    public class NullableFloatAverageAggregator : AverageAggregator<float?>
    {
        /// <summary>
        /// Calculates the value2 of two values.
        /// </summary>
        /// <param name="value1">The first value.</param>
        /// <param name="value2">The second value.</param>
        /// <returns>The result of value2 operation executed over the input parameters.</returns>
        public override decimal? Sum(float? value1, decimal? value2)
        {
            if (value1 == null)
            {
                return value2;
            }

            if (value2 == null)
            {
                return (decimal)value1.Value;
            }

            return (decimal)value1 + value2;
        }
    }

    /// <summary>
    /// Calculates the average over a specified sequence.
    /// </summary>
    public class NullableDecimalAverageAggregator : AverageAggregator<decimal?>
    {
        /// <summary>
        /// Calculates the value2 of two values.
        /// </summary>
        /// <param name="value1">The first value.</param>
        /// <param name="value2">The second value.</param>
        /// <returns>The result of value2 operation executed over the input parameters.</returns>
        public override decimal? Sum(decimal? value1, decimal? value2)
        {
            if (value1 == null)
            {
                return value2;
            }

            if (value2 == null)
            {
                return value1;
            }

            return value1 + value2;
        }
    }

    #endregion // AverageAggregators
}
