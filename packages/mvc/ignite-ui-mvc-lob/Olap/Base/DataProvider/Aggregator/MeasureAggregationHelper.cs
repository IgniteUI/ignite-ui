namespace Infragistics.Olap
{
    using System;

    /// <summary>
    /// Exposes methods for obtaining the appropriate aggregator based on the input parameters.
    /// </summary>
    public static class AggregationHelper
    {
        private static EmptyAggregateable _emptyAggregateable = new EmptyAggregateable();

        /// <summary>
        /// Gets an empty aggregateable.
        /// </summary>
        public static EmptyAggregateable EmptyAggregateable
        {
            get
            {
                return _emptyAggregateable;
            }
        }

        /// <summary>
        /// Hepls to be obtained an aggregator based on the passed parameters.
        /// </summary>
        /// <param name="dataType">The type of the aggregated data.</param>
        /// <param name="aggregatorType">The type of the aggregator.</param>
        /// <returns>The aggregator which can aggregate over the specified data type with specific aggregation operation specified by the aggregator type.</returns>
        public static IAggregator GetDefaultAggregator(Type dataType, AggregatorType aggregatorType)
        {
            switch (aggregatorType)
            {
                case AggregatorType.Sum:
                    return GetDefaultSumAggregator(dataType);

                case AggregatorType.Min:
                    return GetDefaultMinAggregator(dataType);

                case AggregatorType.Max:
                    return GetDefaultMaxAggregator(dataType);

                case AggregatorType.Count:
                    return new CountAggregator();

                case AggregatorType.Average:
                    return GetDefaultAverageAggregator(dataType);

                case AggregatorType.None:
                    return new EmptyAggregator();

                default:
                    throw new NotSupportedException(string.Format(SR.GetString("AggregationHelperAggregatorTypeNotSupported"), aggregatorType.ToString()));
                    break;
            }
        }

        /// <summary>
        /// Hepls to be obtained a <see cref="Aggregator{T}"/> over the specified <paramref name="dataType"/>.
        /// </summary>
        /// <param name="dataType">The type of the aggregated data.</param>
        /// <returns>The sum aggregator which can aggregate over the specified data type.</returns>
        public static IAggregator GetDefaultSumAggregator(Type dataType)
        {
            TypeCode typeCode = Type.GetTypeCode(dataType);
            switch (typeCode)
            {
                case TypeCode.Int16:
                    return new Int16SumAggregator();

                case TypeCode.Int32:
                    return new Int32SumAggregator();

                case TypeCode.Int64:
                    return new Int64SumAggregator();

                case TypeCode.Double:
                    return new DoubleSumAggregator();

                case TypeCode.Decimal:
                    return new DecimalSumAggregator();
            }

            if (dataType == typeof(float))
            {
                return new FloatSumAggregator();
            }

            if (dataType == typeof(short?))
            {
                return new NullableInt16SumAggregator();
            }

            if (dataType == typeof(int?))
            {
                return new NullableInt32SumAggregator();
            }

            if (dataType == typeof(long?))
            {
                return new NullableInt64SumAggregator();
            }

            if (dataType == typeof(double?))
            {
                return new NullableDoubleSumAggregator();
            }

            if (dataType == typeof(decimal?))
            {
                return new NullableDecimalSumAggregator();
            }

            if (dataType == typeof(float?))
            {
                return new NullableFloatSumAggregator();
            }

            // serve as default aggregator
            return new Int32SumAggregator();
        }

        /// <summary>
        /// Hepls to be obtained a <see cref="Aggregator{T}"/> over the specified <paramref name="dataType"/>.
        /// </summary>
        /// <param name="dataType">The type of the aggregated data.</param>
        /// <returns>The min aggregator which can aggregate over the specified data type.</returns>
        public static IAggregator GetDefaultMinAggregator(Type dataType)
        {
            TypeCode typeCode = Type.GetTypeCode(dataType);
            switch (typeCode)
            {
                case TypeCode.Int16:
                    return new Int16MinAggregator();

                case TypeCode.Int32:
                    return new Int32MinAggregator();

                case TypeCode.Int64:
                    return new Int64MinAggregator();

                case TypeCode.Double:
                    return new DoubleMinAggregator();

                case TypeCode.Decimal:
                    return new DecimalMinAggregator();
            }

            if (dataType == typeof(float))
            {
                return new FloatMinAggregator();
            }

            if (dataType == typeof(short?))
            {
                return new NullableInt16MinAggregator();
            }

            if (dataType == typeof(int?))
            {
                return new NullableInt32MinAggregator();
            }

            if (dataType == typeof(long?))
            {
                return new NullableInt64MinAggregator();
            }

            if (dataType == typeof(double?))
            {
                return new NullableDoubleMinAggregator();
            }

            if (dataType == typeof(decimal?))
            {
                return new NullableDecimalMinAggregator();
            }

            if (dataType == typeof(float?))
            {
                return new NullableFloatMinAggregator();
            }

            // serve as default aggregator
            return new Int32MinAggregator();
        }

        /// <summary>
        /// Hepls to be obtained a <see cref="Aggregator{T}"/> over the specified <paramref name="dataType"/>.
        /// </summary>
        /// <param name="dataType">The type of the aggregated data.</param>
        /// <returns>The max aggregator which can aggregate over the specified data type.</returns>
        public static IAggregator GetDefaultMaxAggregator(Type dataType)
        {
            TypeCode typeCode = Type.GetTypeCode(dataType);
            switch (typeCode)
            {
                case TypeCode.Int16:
                    return new Int16MaxAggregator();

                case TypeCode.Int32:
                    return new Int32MaxAggregator();

                case TypeCode.Int64:
                    return new Int64MaxAggregator();

                case TypeCode.Double:
                    return new DoubleMaxAggregator();

                case TypeCode.Decimal:
                    return new DecimalMaxAggregator();
            }

            if (dataType == typeof(float))
            {
                return new FloatMaxAggregator();
            }

            if (dataType == typeof(short?))
            {
                return new NullableInt16MaxAggregator();
            }

            if (dataType == typeof(int?))
            {
                return new NullableInt32MaxAggregator();
            }

            if (dataType == typeof(long?))
            {
                return new NullableInt64MaxAggregator();
            }

            if (dataType == typeof(double?))
            {
                return new NullableDoubleMaxAggregator();
            }

            if (dataType == typeof(decimal?))
            {
                return new NullableDecimalMaxAggregator();
            }

            if (dataType == typeof(float?))
            {
                return new NullableFloatMaxAggregator();
            }

            // serve as default aggregator
            return new Int32MaxAggregator();
        }

        /// <summary>
        /// Hepls to be obtained <see cref="AverageAggregator{T}"/> over the specified <paramref name="dataType"/>.
        /// </summary>
        /// <param name="dataType">The type of the aggregated data.</param>
        /// <returns>The average aggregator which can aggregate over the specified data type.</returns>
        public static IAggregator GetDefaultAverageAggregator(Type dataType)
        {
            TypeCode typeCode = Type.GetTypeCode(dataType);
            switch (typeCode)
            {
                case TypeCode.Int16:
                    return new Int16AverageAggregator();

                case TypeCode.Int32:
                    return new Int32AverageAggregator();

                case TypeCode.Int64:
                    return new Int64AverageAggregator();

                case TypeCode.Double:
                    return new DoubleAverageAggregator();

                case TypeCode.Decimal:
                    return new DecimalAverageAggregator();
            }

            if (dataType == typeof(float))
            {
                return new FloatAverageAggregator();
            }

            if (dataType == typeof(short?))
            {
                return new NullableInt16AverageAggregator();
            }

            if (dataType == typeof(int?))
            {
                return new NullableInt32AverageAggregator();
            }

            if (dataType == typeof(long?))
            {
                return new NullableInt64AverageAggregator();
            }

            if (dataType == typeof(double?))
            {
                return new NullableDoubleAverageAggregator();
            }

            if (dataType == typeof(decimal?))
            {
                return new NullableDecimalAverageAggregator();
            }

            if (dataType == typeof(float?))
            {
                return new NullableFloatAverageAggregator();
            }

            // serve as default aggregator
            return new Int32AverageAggregator();
        }
    }

    /// <summary>
    /// Represents an empty aggregateable.
    /// </summary>
    public class EmptyAggregateable : IAggregateable
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="EmptyAggregateable"/> class.
        /// </summary>
        public EmptyAggregateable()
        {
            this.Aggregator = new EmptyAggregator();
        }

        /// <summary>
        /// Gets or sets the <see cref="IAggregator"/> used for particular aggregation.
        /// </summary>
        public IAggregator Aggregator
        {
            get; set;
        }

        /// <summary>
        /// Gets the value from given <paramref name="instance"/> name="instance"/> which the <see cref="Aggregator"/> aggregates.
        /// </summary>
        /// <param name="instance">Instance of object which contains the aggregated data.</param>
        /// <returns>This method always returns null.</returns>
        public object GetValue(object instance)
        {
            return null;
        }
    }
}