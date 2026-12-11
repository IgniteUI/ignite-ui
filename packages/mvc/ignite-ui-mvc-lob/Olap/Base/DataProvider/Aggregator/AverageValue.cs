namespace Infragistics.Olap
{
    using System;
    using System.Globalization;

    /// <summary>
    /// Provides a convenient way to accumulate and calculate the average value of given quantity.
    /// </summary>
    public class AverageValue
    {
        private object _sum;
        private int _itemsCount;
        private double _result;
        private bool _isResultUpdated = true;

        /// <summary>
        /// Gets the sum used for calculation.
        /// </summary>
        public object Sum
        {
            get
            {
                return this._sum;
            }
        }

        /// <summary>
        /// Gets the average value calculated.
        /// </summary>
        public double Result
        {
            get
            {
                if (!this._isResultUpdated)
                {
                    this._result = Convert.ToDouble(this._sum, CultureInfo.InvariantCulture) / this._itemsCount;
                    this._isResultUpdated = true;
                }

                return this._result;
            }
        }

        /// <summary>
        /// Gets the count of items used for calculation.
        /// </summary>
        public int ItemsCount
        {
            get
            {
                return this._itemsCount;
            }
        }

        /// <summary>
        /// Overrides the default implicit convertion operator.
        /// </summary>
        /// <param name="averageValue">The converted value.</param>
        /// <returns>The result of convertion.</returns>
        public static implicit operator double(AverageValue averageValue)
        {
            return averageValue.Result;
        }

        /// <summary>
        /// Increases the <see cref="Sum"/> value with <paramref name="value"/> and <see cref="ItemsCount"/> with one.
        /// </summary>
        /// <param name="value">Value to increase with.</param>
        /// <param name="sumMethod">Method used to process the sum operation.</param>
        public void IncreaseWith(object value, Func<object, object, object> sumMethod)
        {
            this._sum = sumMethod.Invoke(value, this._sum);
            this._itemsCount++;
            this._isResultUpdated = false;
        }

        /// <summary>
        /// Determines whether the specified <see cref="object"/> is equal to the current <see cref="object"/>.
        /// </summary>
        /// <param name="obj">The <see cref="object"/> to compare with the current <see cref="object"/>. </param>
        /// <returns>true if the specified <see cref="object"/> is equal to the current <see cref="object"/>; otherwise, false.</returns>
        public override bool Equals(object obj)
        {
            AverageValue comparedValue = obj as AverageValue;
            if (comparedValue == null)
            {
                return false;
            }

            return comparedValue.Result == this.Result;
        }

        /// <summary>
        /// Returns the hash code.
        /// </summary>
        /// <returns>The hash code of this instance.</returns>
        public override int GetHashCode()
        {
            return this._result.GetHashCode();
        }
    }

    /// <summary>
    /// Provides a convenient way to accumulate and calculate the average value of given quantity.
    /// </summary>
    /// <typeparam name="T">The type of data over which this <see cref="AverageValue{T}"/> is calculated.</typeparam>
    public class AverageValue<T>
    {
        private decimal? _sum;
        private int _itemsCount;
        private decimal _result;
        private bool _isDirty = false;

        /// <summary>
        /// Gets the sum used for calculation.
        /// </summary>
        public decimal? Sum
        {
            get
            {
                return this._sum;
            }
        }

        /// <summary>
        /// Gets the average value calculated.
        /// </summary>
        public virtual decimal? Result
        {
            get
            {
                if (!this._sum.HasValue)
                {
                    return null;
                }

                if (this._isDirty)
                {                    
                    this._result = Convert.ToDecimal(this._sum, CultureInfo.InvariantCulture) / this._itemsCount;
                    this._isDirty = false;
                }

                return this._result;
            }
        }

        /// <summary>
        /// Gets the count of items used for calculation.
        /// </summary>
        public int ItemsCount
        {
            get
            {
                return this._itemsCount;
            }
        }

        /// <summary>
        /// Overrides the default implicit convertion operator.
        /// </summary>
        /// <param name="averageValue">The converted value.</param>
        /// <returns>The result of convertion.</returns>
        public static implicit operator decimal?(AverageValue<T> averageValue)
        {
            return averageValue.Result;
        }

        /// <summary>
        /// Increases the <see cref="Sum"/> value with <paramref name="value"/> and <see cref="ItemsCount"/> with one.
        /// </summary>
        /// <param name="value">Value to increase with.</param>
        /// <param name="sumMethod">Method used to process the sum operation.</param>
        public virtual void IncreaseWith(T value, Func<T, decimal?, decimal?> sumMethod)
        {
            this._sum = sumMethod.Invoke(value, this._sum);
            this._itemsCount++;
            this._isDirty = true;
        }

        /// <summary>
        /// Determines whether the specified <see cref="object"/> is equal to the current <see cref="object"/>.
        /// </summary>
        /// <param name="obj">The <see cref="object"/> to compare with the current <see cref="object"/>. </param>
        /// <returns>true if the specified <see cref="object"/> is equal to the current <see cref="object"/>; otherwise, false.</returns>
        public override bool Equals(object obj)
        {
            AverageValue<T> comparedValue = obj as AverageValue<T>;
            if (comparedValue == null)
            {
                return false;
            }

            return comparedValue.Result == this.Result;
        }

        /// <summary>
        /// Returns the hash code.
        /// </summary>
        /// <returns>The hash code of this instance.</returns>
        public override int GetHashCode()
        {
            return this._result.GetHashCode();
        }
    }
}