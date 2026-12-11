namespace Infragistics.Olap
{
    using System.Collections;

    #region SumAggregators

    /// <summary>
    /// Represents a sum aggregator which operates over the specified type of data.
    /// </summary>
    /// <typeparam name="T">The type of the imput data which this aggregator operates with.</typeparam>
    public abstract class Aggregator<T> : IAggregator<T>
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
        public abstract IAggregationResult<T, T> Evaluate(IAggregationResult<T, T> oldResult, IAggregateable aggregateable, IEnumerable items);

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>
        public abstract IAggregationResult<T, T> Evaluate(IAggregationResult<T, T> oldResult, T value);

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="aggregateable">The <see cref="IAggregateable"/> which this <see cref="IAggregator"/> operates with.</param>
        /// <param name="items">The aggregated items.</param>
        /// <returns>The recalcualted result of aggregation.</returns>
        public IAggregationResult Evaluate(IAggregationResult oldResult, IAggregateable aggregateable, IEnumerable items)
        {
            return this.Evaluate((oldResult as IAggregationResult<T, T>), aggregateable, items);
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>
        public IAggregationResult Evaluate(IAggregationResult oldResult, object value)
        {
            return this.Evaluate((oldResult as IAggregationResult<T, T>), (T)value);
        }        
    }

    /// <summary>
    /// Represents a sum aggregator which operates with type of short as its imput data type.
    /// </summary>
    public class Int16SumAggregator : Aggregator<short>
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
            short value = 0;
            foreach (var dataItem in items)
            {
                value += (short)aggregateable.GetValue(dataItem);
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

            oldResult.Value += value;
            return oldResult;
        }
    }

    /// <summary>
    /// Represents a sum aggregator which operates with type of short? as its imput data type.
    /// </summary>
    public class NullableInt16SumAggregator : Aggregator<short?>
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
            foreach (var dataItem in items)
            {
                short? addValue = (short?)aggregateable.GetValue(dataItem);
                if (addValue == null)
                {
                    continue;
                }

                if (value == null)
                {
                    value = addValue;
                }
                else
                {
                    value += addValue;
                }
            }

            return new SingleResult<short?>(value);
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>
        public override IAggregationResult<short?, short?> Evaluate(IAggregationResult<short?, short?> oldResult, short? value)
        {
            if (oldResult == null)
            {
                return new SingleResult<short?>(value);
            }

            oldResult.Value += value;
            return oldResult;
        }
    }

    /// <summary>
    /// Represents a sum aggregator which operates with type of int as its imput data type.
    /// </summary>
    public class Int32SumAggregator : Aggregator<int>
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
            int value = 0;
            foreach (var dataItem in items)
            {
                value += (int)aggregateable.GetValue(dataItem);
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

            oldResult.Value += value;
            return oldResult;
        }
    }

    /// <summary>
    /// Represents a sum aggregator which operates with type of int? as its imput data type.
    /// </summary>
    public class NullableInt32SumAggregator : Aggregator<int?>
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
            foreach (var dataItem in items)
            {
                int? addValue = (int?)aggregateable.GetValue(dataItem);
                if (addValue == null)
                {
                    continue;
                }

                if (value == null)
                {
                    value = addValue;
                }
                else
                {
                    value += addValue;
                }
            }

            return new SingleResult<int?>(value);
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>
        public override IAggregationResult<int?, int?> Evaluate(IAggregationResult<int?, int?> oldResult, int? value)
        {
            if (oldResult == null)
            {
                return new SingleResult<int?>(value);
            }

            oldResult.Value += value;
            return oldResult;
        }
    }

    /// <summary>
    /// Represents a sum aggregator which operates with type of long as its imput data type.
    /// </summary>
    public class Int64SumAggregator : Aggregator<long>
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
            long value = 0;
            foreach (var dataItem in items)
            {
                value += (long)aggregateable.GetValue(dataItem);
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

            oldResult.Value += value;

            return oldResult;
        }
    }

    /// <summary>
    /// Represents a sum aggregator which operates with type of long? as its imput data type.
    /// </summary>
    public class NullableInt64SumAggregator : Aggregator<long?>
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
            foreach (var dataItem in items)
            {
                long? addValue = (long?)aggregateable.GetValue(dataItem);
                if (addValue == null)
                {
                    continue;
                }

                if (value == null)
                {
                    value = addValue;
                }
                else
                {
                    value += addValue;
                }
            }

            return new SingleResult<long?>(value);
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>
        public override IAggregationResult<long?, long?> Evaluate(IAggregationResult<long?, long?> oldResult, long? value)
        {
            if (oldResult == null)
            {
                return new SingleResult<long?>(value);
            }

            oldResult.Value += value;

            return oldResult;
        }
    }

    /// <summary>
    /// Represents a sum aggregator which operates with type of double as its imput data type.
    /// </summary>
    public class DoubleSumAggregator : Aggregator<double>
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
            double value = 0;
            foreach (var dataItem in items)
            {
                value += (double)aggregateable.GetValue(dataItem);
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

            oldResult.Value += value;

            return oldResult;
        }
    }

    /// <summary>
    /// Represents a sum aggregator which operates with type of double? as its imput data type.
    /// </summary>
    public class NullableDoubleSumAggregator : Aggregator<double?>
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
            foreach (var dataItem in items)
            {
                double? addValue = (double?)aggregateable.GetValue(dataItem);
                if (addValue == null)
                {
                    continue;
                }

                if (value == null)
                {
                    value = addValue;
                }
                else
                {
                    value += addValue;
                }
            }

            return new SingleResult<double?>(value);
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>
        public override IAggregationResult<double?, double?> Evaluate(IAggregationResult<double?, double?> oldResult, double? value)
        {
            if (oldResult == null)
            {
                return new SingleResult<double?>(value);
            }

            oldResult.Value += value;

            return oldResult;
        }
    }

    /// <summary>
    /// Represents a sum aggregator which operates with type of decimal as its imput data type.
    /// </summary>
    public class DecimalSumAggregator : Aggregator<decimal>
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
            decimal value = 0;
            foreach (var dataItem in items)
            {
                value += (decimal)aggregateable.GetValue(dataItem);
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

            oldResult.Value += value;

            return oldResult;
        }
    }

    /// <summary>
    /// Represents a sum aggregator which operates with type of decimal? as its imput data type.
    /// </summary>
    public class NullableDecimalSumAggregator : Aggregator<decimal?>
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
            foreach (var dataItem in items)
            {
                decimal? addValue = (decimal?)aggregateable.GetValue(dataItem);
                if (addValue == null)
                {
                    continue;
                }

                if (value == null)
                {
                    value = addValue;
                }
                else
                {
                    value += addValue;
                }
            }

            return new SingleResult<decimal?>(value);
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>
        public override IAggregationResult<decimal?, decimal?> Evaluate(IAggregationResult<decimal?, decimal?> oldResult, decimal? value)
        {
            if (oldResult == null)
            {
                return new SingleResult<decimal?>(value);
            }

            oldResult.Value += value;

            return oldResult;
        }
    }

    /// <summary>
    /// Represents a sum aggregator which operates with type of float as its imput data type.
    /// </summary>
    public class FloatSumAggregator : Aggregator<float>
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
            float value = 0;
            foreach (var dataItem in items)
            {
                value += (float)aggregateable.GetValue(dataItem);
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

            oldResult.Value += value;

            return oldResult;
        }
    }

    /// <summary>
    /// Represents a sum aggregator which operates with type of float? as its imput data type.
    /// </summary>
    public class NullableFloatSumAggregator : Aggregator<float?>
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
            foreach (var dataItem in items)
            {
                float? addValue = (float?)aggregateable.GetValue(dataItem);
                if (addValue == null)
                {
                    continue;
                }

                if (value == null)
                {
                    value = addValue;
                }
                else
                {
                    value += addValue;
                }
            }

            return new SingleResult<float?>(value);
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>
        public override IAggregationResult<float?, float?> Evaluate(IAggregationResult<float?, float?> oldResult, float? value)
        {
            if (oldResult == null)
            {
                return new SingleResult<float?>(value);
            }

            oldResult.Value += value;

            return oldResult;
        }
    }

    #endregion // SumAggregators
}
