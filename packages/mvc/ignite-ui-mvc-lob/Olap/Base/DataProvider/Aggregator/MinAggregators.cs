using System;
using System.Collections;

namespace Infragistics.Olap
{
    /// <summary>
    /// Represents a min value aggregator which operates with type of short as its imput data type.
    /// </summary>
    public class Int16MinAggregator : Aggregator<short>
    {
        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="aggregateable">The <see cref="IAggregateable"/> which this <see cref="IAggregator"/> operates with.</param>
        /// <param name="items">The aggregated items.</param>
        /// <returns>The recalcualted result of aggregation.</returns>
        public override IAggregationResult<short, short> Evaluate(IAggregationResult<short, short> oldResult, IAggregateable aggregateable, IEnumerable items)
        {
            short value = short.MaxValue;
            foreach (var dataItem in items)
            {
                short addValue = (short)aggregateable.GetValue(dataItem);
                value = Math.Min(value, addValue);
            }

            return new SingleResult<short>(value);
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>
        public override IAggregationResult<short, short> Evaluate(IAggregationResult<short, short> oldResult, short value)
        {
            if (oldResult == null)
            {
                return new SingleResult<short>(value);
            }

            oldResult.Value = Math.Min(oldResult.Value, value);

            return oldResult;
        }
    }

    /// <summary>
    /// Represents a min value aggregator which operates with type of short? as its imput data type.
    /// </summary>
    public class NullableInt16MinAggregator : Aggregator<short?>
    {
        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="aggregateable">The <see cref="IAggregateable"/> which this <see cref="IAggregator"/> operates with.</param>
        /// <param name="items">The aggregated items.</param>
        /// <returns>The recalcualted result of aggregation.</returns>
        public override IAggregationResult<short?, short?> Evaluate(IAggregationResult<short?, short?> oldResult, IAggregateable aggregateable, IEnumerable items)
        {
            short? value = null;
            short resultValue = short.MaxValue;
            bool hasValue = false;

            foreach (var dataItem in items)
            {
                short? addValue = (short?)aggregateable.GetValue(dataItem);
                if (addValue == null)
                {
                    continue;
                }

                resultValue = Math.Min(resultValue, (short)addValue);
                hasValue = true;
            }

            if (hasValue)
            {
                value = resultValue;
            }

            return new SingleResult<short?>(value);
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>
        /// <exception cref="NotImplementedException"></exception>
        public override IAggregationResult<short?, short?> Evaluate(IAggregationResult<short?, short?> oldResult, short? value)
        {
            throw new NotImplementedException();
        }
    }

    /// <summary>
    /// Represents a min value aggregator which operates with type of int as its imput data type.
    /// </summary>
    public class Int32MinAggregator : Aggregator<int>
    {
        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="aggregateable">The <see cref="IAggregateable"/> which this <see cref="IAggregator"/> operates with.</param>
        /// <param name="items">The aggregated items.</param>
        /// <returns>The recalcualted result of aggregation.</returns>
        public override IAggregationResult<int, int> Evaluate(IAggregationResult<int, int> oldResult, IAggregateable aggregateable, IEnumerable items)
        {
            int value = int.MaxValue;
            foreach (var dataItem in items)
            {
                int addValue = (int)aggregateable.GetValue(dataItem);
                value = Math.Min(value, addValue);
            }

            return new SingleResult<int>(value);
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>
        public override IAggregationResult<int, int> Evaluate(IAggregationResult<int, int> oldResult, int value)
        {
            if (oldResult == null)
            {
                return new SingleResult<int>(value);
            }

            oldResult.Value = Math.Min(oldResult.Value, value);

            return oldResult;
        }
    }

    /// <summary>
    /// Represents a min value aggregator which operates with type of int? as its imput data type.
    /// </summary>
    public class NullableInt32MinAggregator : Aggregator<int?>
    {
        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="aggregateable">The <see cref="IAggregateable"/> which this <see cref="IAggregator"/> operates with.</param>
        /// <param name="items">The aggregated items.</param>
        /// <returns>The recalcualted result of aggregation.</returns>
        public override IAggregationResult<int?, int?> Evaluate(IAggregationResult<int?, int?> oldResult, IAggregateable aggregateable, IEnumerable items)
        {            
            int? value = null;
            int resultValue = int.MaxValue;
            bool hasValue = false;

            foreach (var dataItem in items)
            {
                int? addValue = (int?)aggregateable.GetValue(dataItem);
                if (addValue == null)
                {
                    continue;
                }
                
                resultValue = Math.Min(resultValue, (int)addValue);
                hasValue = true;
            }

            if (hasValue)
            {
                value = resultValue;
            }

            return new SingleResult<int?>(value);
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>
        /// <exception cref="NotImplementedException"></exception>
        public override IAggregationResult<int?, int?> Evaluate(IAggregationResult<int?, int?> oldResult, int? value)
        {
            throw new NotImplementedException();
        }
    }

    /// <summary>
    /// Represents a min value aggregator which operates with type of long as its imput data type.
    /// </summary>
    public class Int64MinAggregator : Aggregator<long>
    {
        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="aggregateable">The <see cref="IAggregateable"/> which this <see cref="IAggregator"/> operates with.</param>
        /// <param name="items">The aggregated items.</param>
        /// <returns>The recalcualted result of aggregation.</returns>
        public override IAggregationResult<long, long> Evaluate(IAggregationResult<long, long> oldResult, IAggregateable aggregateable, IEnumerable items)
        {            
            long value = long.MaxValue;
            foreach (var dataItem in items)
            {
                long addValue = (long)aggregateable.GetValue(dataItem);
                value = Math.Min(value, addValue);
            }

            return new SingleResult<long>(value);
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>        
        public override IAggregationResult<long, long> Evaluate(IAggregationResult<long, long> oldResult, long value)
        {
            if (oldResult == null)
            {
                return new SingleResult<long>(value);
            }

            oldResult.Value = Math.Min(oldResult.Value, value);

            return oldResult;
        }
    }

    /// <summary>
    /// Represents a min value aggregator which operates with type of long? as its imput data type.
    /// </summary>
    public class NullableInt64MinAggregator : Aggregator<long?>
    {
        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="aggregateable">The <see cref="IAggregateable"/> which this <see cref="IAggregator"/> operates with.</param>
        /// <param name="items">The aggregated items.</param>
        /// <returns>The recalcualted result of aggregation.</returns>
        public override IAggregationResult<long?, long?> Evaluate(IAggregationResult<long?, long?> oldResult, IAggregateable aggregateable, IEnumerable items)
        {            
            long? value = null;
            long resultValue = long.MaxValue;
            bool hasValue = false;

            foreach (var dataItem in items)
            {
                long? addValue = (long?)aggregateable.GetValue(dataItem);
                if (addValue == null)
                {
                    continue;
                }

                resultValue = Math.Min(resultValue, (long)addValue);
                hasValue = true;
            }

            if (hasValue)
            {
                value = resultValue;
            }

            return new SingleResult<long?>(value);
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>
        /// <exception cref="NotImplementedException"></exception>
        public override IAggregationResult<long?, long?> Evaluate(IAggregationResult<long?, long?> oldResult, long? value)
        {
            throw new NotImplementedException();
        }
    }

    /// <summary>
    /// Represents a min value aggregator which operates with type of double as its imput data type.
    /// </summary>
    public class DoubleMinAggregator : Aggregator<double>
    {
        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="aggregateable">The <see cref="IAggregateable"/> which this <see cref="IAggregator"/> operates with.</param>
        /// <param name="items">The aggregated items.</param>
        /// <returns>The recalcualted result of aggregation.</returns>
        public override IAggregationResult<double, double> Evaluate(IAggregationResult<double, double> oldResult, IAggregateable aggregateable, IEnumerable items)
        {            
            double value = double.MaxValue;
            foreach (var dataItem in items)
            {
                double addValue = (double)aggregateable.GetValue(dataItem);
                value = Math.Min(value, addValue);
            }

            return new SingleResult<double>(value);
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>        
        public override IAggregationResult<double, double> Evaluate(IAggregationResult<double, double> oldResult, double value)
        {
            if (oldResult == null)
            {
                return new SingleResult<double>(value);
            }

            oldResult.Value = Math.Min(oldResult.Value, value);

            return oldResult;
        }
    }

    /// <summary>
    /// Represents a min value aggregator which operates with type of double? as its imput data type.
    /// </summary>
    public class NullableDoubleMinAggregator : Aggregator<double?>
    {
        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="aggregateable">The <see cref="IAggregateable"/> which this <see cref="IAggregator"/> operates with.</param>
        /// <param name="items">The aggregated items.</param>
        /// <returns>The recalcualted result of aggregation.</returns>
        public override IAggregationResult<double?, double?> Evaluate(IAggregationResult<double?, double?> oldResult, IAggregateable aggregateable, IEnumerable items)
        {            
            double? value = null;
            double resultValue = double.MaxValue;
            bool hasValue = false;

            foreach (var dataItem in items)
            {
                double? addValue = (double?)aggregateable.GetValue(dataItem);
                if (addValue == null)
                {
                    continue;
                }

                resultValue = Math.Min(resultValue, (double)addValue);
                hasValue = true;
            }

            if (hasValue)
            {
                value = resultValue;
            }

            return new SingleResult<double?>(value);
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>
        /// <exception cref="NotImplementedException"></exception>
        public override IAggregationResult<double?, double?> Evaluate(IAggregationResult<double?, double?> oldResult, double? value)
        {
            throw new NotImplementedException();
        }
    }

    /// <summary>
    /// Represents a min value aggregator which operates with type of decimal as its imput data type.
    /// </summary>
    public class DecimalMinAggregator : Aggregator<decimal>
    {
        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="aggregateable">The <see cref="IAggregateable"/> which this <see cref="IAggregator"/> operates with.</param>
        /// <param name="items">The aggregated items.</param>
        /// <returns>The recalcualted result of aggregation.</returns>
        public override IAggregationResult<decimal, decimal> Evaluate(IAggregationResult<decimal, decimal> oldResult, IAggregateable aggregateable, IEnumerable items)
        {            
            decimal value = decimal.MaxValue;
            foreach (var dataItem in items)
            {
                decimal addValue = (decimal)aggregateable.GetValue(dataItem);
                value = Math.Min(value, addValue);
            }

            return new SingleResult<decimal>(value);
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>        
        public override IAggregationResult<decimal, decimal> Evaluate(IAggregationResult<decimal, decimal> oldResult, decimal value)
        {
            if (oldResult == null)
            {
                return new SingleResult<decimal>(value);
            }

            oldResult.Value = Math.Min(oldResult.Value, value);

            return oldResult;
        }
    }

    /// <summary>
    /// Represents a min value aggregator which operates with type of decimal? as its imput data type.
    /// </summary>
    public class NullableDecimalMinAggregator : Aggregator<decimal?>
    {
        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="aggregateable">The <see cref="IAggregateable"/> which this <see cref="IAggregator"/> operates with.</param>
        /// <param name="items">The aggregated items.</param>
        /// <returns>The recalcualted result of aggregation.</returns>
        public override IAggregationResult<decimal?, decimal?> Evaluate(IAggregationResult<decimal?, decimal?> oldResult, IAggregateable aggregateable, IEnumerable items)
        {            
            decimal? value = null;
            decimal resultValue = decimal.MaxValue;
            bool hasValue = false;

            foreach (var dataItem in items)
            {
                decimal? addValue = (decimal?)aggregateable.GetValue(dataItem);
                if (addValue == null)
                {
                    continue;
                }

                resultValue = Math.Min(resultValue, (decimal)addValue);
                hasValue = true;
            }

            if (hasValue)
            {
                value = resultValue;
            }

            return new SingleResult<decimal?>(value);
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>
        /// <exception cref="NotImplementedException"></exception>
        public override IAggregationResult<decimal?, decimal?> Evaluate(IAggregationResult<decimal?, decimal?> oldResult, decimal? value)
        {
            throw new NotImplementedException();
        }
    }

    /// <summary>
    /// Represents a min value aggregator which operates with type of float as its imput data type.
    /// </summary>
    public class FloatMinAggregator : Aggregator<float>
    {
        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="aggregateable">The <see cref="IAggregateable"/> which this <see cref="IAggregator"/> operates with.</param>
        /// <param name="items">The aggregated items.</param>
        /// <returns>The recalcualted result of aggregation.</returns>
        public override IAggregationResult<float, float> Evaluate(IAggregationResult<float, float> oldResult, IAggregateable aggregateable, IEnumerable items)
        {            
            float value = float.MaxValue;
            foreach (var dataItem in items)
            {
                float addValue = (float)aggregateable.GetValue(dataItem);
                value = Math.Min(value, addValue);
            }

            return new SingleResult<float>(value);
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>        
        public override IAggregationResult<float, float> Evaluate(IAggregationResult<float, float> oldResult, float value)
        {
            if (oldResult == null)
            {
                return new SingleResult<float>(value);
            }

            oldResult.Value = Math.Min(oldResult.Value, value);

            return oldResult;
        }
    }

    /// <summary>
    /// Represents a min value aggregator which operates with type of float? as its imput data type.
    /// </summary>
    public class NullableFloatMinAggregator : Aggregator<float?>
    {
        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="aggregateable">The <see cref="IAggregateable"/> which this <see cref="IAggregator"/> operates with.</param>
        /// <param name="items">The aggregated items.</param>
        /// <returns>The recalcualted result of aggregation.</returns>
        public override IAggregationResult<float?, float?> Evaluate(IAggregationResult<float?, float?> oldResult, IAggregateable aggregateable, IEnumerable items)
        {            
            float? value = null;
            float resultValue = float.MaxValue;
            bool hasValue = false;

            foreach (var dataItem in items)
            {
                float? addValue = (float?)aggregateable.GetValue(dataItem);
                if (addValue == null)
                {
                    continue;
                }

                resultValue = Math.Min(resultValue, (float)addValue);
                hasValue = true;
            }

            if (hasValue)
            {
                value = resultValue;
            }

            return new SingleResult<float?>(value);
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>
        /// <exception cref="NotImplementedException"></exception>
        public override IAggregationResult<float?, float?> Evaluate(IAggregationResult<float?, float?> oldResult, float? value)
        {
            throw new NotImplementedException();
        }
    }
}
