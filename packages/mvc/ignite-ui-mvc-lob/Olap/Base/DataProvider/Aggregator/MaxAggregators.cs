using System;
using System.Collections;

namespace Infragistics.Olap
{
    /// <summary>
    /// Represents a max value aggregator which operates with type of <see cref="Int16"/> as its input data type.
    /// </summary>
    public class Int16MaxAggregator : Aggregator<short>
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
            short value = short.MinValue;
            foreach (var dataItem in items)
            {
                short addValue = (short)aggregateable.GetValue(dataItem);
                value = Math.Max(value, addValue);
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

            oldResult.Value = Math.Max(oldResult.Value, value);

            return oldResult;
        }
    }

    /// <summary>
    /// Represents a max value aggregator which operates with type of int as its input data type.
    /// </summary>
    public class Int32MaxAggregator : Aggregator<int>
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
            int value = int.MinValue;
            foreach (var dataItem in items)
            {
                int addValue = (int)aggregateable.GetValue(dataItem);
                value = Math.Max(value, addValue);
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

            oldResult.Value = Math.Max(oldResult.Value, value);

            return oldResult;
        }
    }

    /// <summary>
    /// Represents a max value aggregator which operates with type of long as its input data type.
    /// </summary>
    public class Int64MaxAggregator : Aggregator<long>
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
            long value = long.MinValue;
            foreach (var dataItem in items)
            {
                long addValue = (long)aggregateable.GetValue(dataItem);
                value = Math.Max(value, addValue);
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

            oldResult.Value = Math.Max(oldResult.Value, value);

            return oldResult;
        }
    }

    /// <summary>
    /// Represents a max value aggregator which operates with type of double as its input data type.
    /// </summary>
    public class DoubleMaxAggregator : Aggregator<double>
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
            double value = double.MinValue;
            foreach (var dataItem in items)
            {
                double addValue = (double)aggregateable.GetValue(dataItem);
                value = Math.Max(value, addValue);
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

            oldResult.Value = Math.Max(oldResult.Value, value);

            return oldResult;
        }
    }

    /// <summary>
    /// Represents a max value aggregator which operates with type of decimal as its input data type.
    /// </summary>
    public class DecimalMaxAggregator : Aggregator<decimal>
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
            decimal value = decimal.MinValue;
            foreach (var dataItem in items)
            {
                decimal addValue = (decimal)aggregateable.GetValue(dataItem);
                value = Math.Max(value, addValue);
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

            oldResult.Value = Math.Max(oldResult.Value, value);

            return oldResult;
        }
    }

    /// <summary>
    /// Represents a max value aggregator which operates with type of float as its input data type.
    /// </summary>
    public class FloatMaxAggregator : Aggregator<float>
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
            float value = float.MinValue;
            foreach (var dataItem in items)
            {
                float addValue = (float)aggregateable.GetValue(dataItem);
                value = Math.Max(value, addValue);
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

            oldResult.Value = Math.Max(oldResult.Value, value);

            return oldResult;
        }
    }

    /// <summary>
    /// Represents a max value aggregator which operates with type of <see cref="Nullable{Int16}"/> as its input data type.
    /// </summary>
    public class NullableInt16MaxAggregator : Aggregator<short?>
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
            short resultValue = short.MinValue;
            bool hasValue = false;

            foreach (var dataItem in items)
            {
                short? addValue = (short?)aggregateable.GetValue(dataItem);
                if (addValue == null)
                {
                    continue;
                }

                resultValue = Math.Max(resultValue, (short)addValue);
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
    /// Represents a max value aggregator which operates with type of int? as its input data type.
    /// </summary>
    public class NullableInt32MaxAggregator : Aggregator<int?>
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
            int resultValue = int.MinValue;
            bool hasValue = false;

            foreach (var dataItem in items)
            {
                int? addValue = (int?)aggregateable.GetValue(dataItem);
                if (addValue == null)
                {
                    continue;
                }

                resultValue = Math.Max(resultValue, (int)addValue);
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
    /// Represents a max value aggregator which operates with type of long as its input data type.
    /// </summary>
    public class NullableInt64MaxAggregator : Aggregator<long?>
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
            long resultValue = long.MinValue;
            bool hasValue = false;

            foreach (var dataItem in items)
            {
                long? addValue = (long?)aggregateable.GetValue(dataItem);
                if (addValue == null)
                {
                    continue;
                }

                resultValue = Math.Max(resultValue, (long)addValue);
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
    /// Represents a max value aggregator which operates with type of double? as its input data type.
    /// </summary>
    public class NullableDoubleMaxAggregator : Aggregator<double?>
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
            double resultValue = double.MinValue;
            bool hasValue = false;

            foreach (var dataItem in items)
            {
                double? addValue = (double?)aggregateable.GetValue(dataItem);
                if (addValue == null)
                {
                    continue;
                }

                resultValue = Math.Max(resultValue, (double)addValue);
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
    /// Represents a max value aggregator which operates with type of decimal? as its input data type.
    /// </summary>
    public class NullableDecimalMaxAggregator : Aggregator<decimal?>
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
            decimal resultValue = decimal.MinValue;
            bool hasValue = false;

            foreach (var dataItem in items)
            {
                decimal? addValue = (decimal?)aggregateable.GetValue(dataItem);
                if (addValue == null)
                {
                    continue;
                }

                resultValue = Math.Max(resultValue, (decimal)addValue);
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
    /// Represents a max value aggregator which operates with type of float? as its input data type.
    /// </summary>
    public class NullableFloatMaxAggregator : Aggregator<float?>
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
            float resultValue = float.MinValue;
            bool hasValue = false;

            foreach (var dataItem in items)
            {
                float? addValue = (float?)aggregateable.GetValue(dataItem);
                if (addValue == null)
                {
                    continue;
                }

                resultValue = Math.Max(resultValue, (float)addValue);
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