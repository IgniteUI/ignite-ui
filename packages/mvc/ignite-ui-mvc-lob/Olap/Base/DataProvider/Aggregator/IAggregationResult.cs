namespace Infragistics.Olap
{
    /// <summary>
    /// Represents the result of aggregation operation.
    /// </summary>
    public interface IAggregationResult
    {
        /// <summary>
        /// Gets the value of the aggregation.
        /// </summary>
        object Value { get; }

        /// <summary>
        /// Gets the instance of the cache object which the <see cref="IAggregator"/> operates with.
        /// </summary>
        object Cache { get; }
    }

    /// <summary>
    /// Represents the result of aggregation operation.
    /// </summary>
    /// <typeparam name="TResult">The type of the result.</typeparam>
    /// <typeparam name="TCache">The type of the cache.</typeparam>
    public interface IAggregationResult<TResult, TCache> : IAggregationResult
    {
        /// <summary>
        /// Gets or sets the value of the aggregation.
        /// </summary>
        new TResult Value { get; set; }

        /// <summary>
        /// Gets the instance of the cache object which the <see cref="IAggregator"/> operates with.
        /// </summary>
        new TCache Cache { get; }
    }

    /// <summary>
    /// Represents the result of aggregation operation where the types of result value and result cache are the same.
    /// </summary>
    /// <typeparam name="T">The type of the both <see cref="Value"/> and <see cref="Cache"/>.</typeparam>
    public class SingleResult<T> : IAggregationResult<T, T>
    {
        private T _value;

        /// <summary>
        /// Initializes a new instance of the <see cref="SingleResult&lt;T&gt;"/> class.
        /// </summary>
        /// <param name="value">The value.</param>
        public SingleResult(T value)
        {
            this.Value = value;
        }

        /// <summary>
        /// Gets or sets the value of the aggregation.
        /// </summary>
        public T Value
        {
            get
            {
                return this._value;
            }

            set
            {
                this._value = value;
            }
        }

        /// <summary>
        /// Gets the instance of the cache object which the <see cref="IAggregator"/> operates with.
        /// </summary>
        public T Cache
        {
            get
            {
                return this._value;
            }
        }

        /// <summary>
        /// Gets the value of the aggregation.
        /// </summary>
        object IAggregationResult.Value
        {
            get { return this.Value; }
        }

        /// <summary>
        /// Gets the instance of the cache object which the <see cref="IAggregator"/> operates with.
        /// </summary>
        object IAggregationResult.Cache
        {
            get { return this.Cache; }
        }
    }

    /// <summary>
    /// Represents the result of average operation.
    /// </summary>
    /// <typeparam name="T">The type of the values this aggregator operates with.</typeparam>
    public class AverageResult<T> : IAggregationResult<decimal?, AverageValue<T>>
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="AverageResult&lt;T&gt;"/> class.
        /// </summary>
        /// <param name="value">The value.</param>
        /// <param name="chache">The chache.</param>
        public AverageResult(decimal? value, AverageValue<T> chache)
        {
            this.Value = value;
            this.Cache = chache;
        }

        /// <summary>
        /// Gets or sets the value of the aggregation.
        /// </summary>
        public decimal? Value
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or sets the instance of the cache object which the <see cref="IAggregator"/> operates with.
        /// </summary>
        public AverageValue<T> Cache
        {
            get;
            set;
        }

        /// <summary>
        /// Gets the value of the aggregation.
        /// </summary>
        object IAggregationResult.Value
        {
            get { return this.Value; }
        }

        /// <summary>
        /// Gets the instance of the cache object which the <see cref="IAggregator"/> operates with.
        /// </summary>
        object IAggregationResult.Cache
        {
            get { return this.Cache; }
        }
    }
}