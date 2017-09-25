namespace Infragistics.Olap.Data.Base
{
    /// <summary>
    /// Represents a cell in a Result
    /// </summary>
    public class Cell : ICell
    {
        private static ICell empty = new Cell(string.Empty, string.Empty);
        private string _formattedValue;
        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="Cell"/> class.
        /// </summary>
        /// <param name="value">The value. Null values are allowed</param>
        /// <param name="formattedValue">The formatted value. Null formatted values are allowed</param>
        public Cell(object value, string formattedValue)
        {
            this.Value = value;
            this._formattedValue = formattedValue;
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="Cell"/> class.
        /// </summary>
        /// <param name="value">The value.</param>
        /// <param name="formattedValue">The formatted value.</param>
        /// <param name="displayFormat">The display format.</param>
        public Cell(object value, string formattedValue, string displayFormat)
        {
            this.Value = value;
            this.DisplayFormat = displayFormat;
            this._formattedValue = formattedValue;
        }

        #endregion

        /// <summary>
        /// Gets instance of empty <see cref="Cell"/> object.
        /// </summary>
        public static ICell Empty
        {
            get
            {
                return empty;
            }
        }

        #region Implementation of ICell

        /// <summary>
        /// Gets the value.
        /// </summary>
        /// <value>The value.</value>
        public object Value { get; private set; }


        /// <summary>
        /// Gets the formated value. It could be null.
        /// </summary>
        /// <value>The formatted value.</value>
        public string FormattedValue
        {
            get
            {
                if (this._formattedValue == null)
                {
                    if (!string.IsNullOrEmpty(this.DisplayFormat))
                    {
                        this._formattedValue = string.Format(this.DisplayFormat, this.Value);
                    }
                    else if (this.Value != null)
                    {
                        this._formattedValue = this.Value.ToString();
                    }
                }

                return this._formattedValue;
            }
        }

        /// <summary>
        /// Gets the display format.
        /// </summary>
        /// <value>The display format.</value>
        public string DisplayFormat { get; private set; }

        /// <summary>
        /// Sets the value to the cell.
        /// </summary>
        /// <param name="value">The value.</param>
        /// <param name="formattedValue">The formatted value.</param>
        /// <param name="displayFormat">The display format</param>
        public void SetValue(object value, string formattedValue, string displayFormat)
        {
            this.Value = value;
            this.DisplayFormat = displayFormat;
            this._formattedValue = formattedValue;
        }

        #endregion
    }
}
