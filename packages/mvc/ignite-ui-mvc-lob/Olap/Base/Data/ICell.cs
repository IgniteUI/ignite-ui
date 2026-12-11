using System.Collections.ObjectModel;
using System.Collections.Generic;
namespace Infragistics.Olap.Data
{
    /// <summary>
    /// Represents a cell in a Result
    /// </summary>
    public interface ICell
    {
        #region Properties
        
        /// <summary>
        /// Gets the value.
        /// </summary>
        /// <value>The value.</value>
        object Value { get; }

        /// <summary>
        /// Gets the formated value.
        /// </summary>
        /// <value>The formatted value.</value>
        string FormattedValue { get; }

        /// <summary>
        /// Gets the display format.
        /// </summary>
        /// <value>The display format.</value>
        string DisplayFormat { get; }
        #endregion Properties

        /// <summary>
        /// Sets the value to the cell.
        /// </summary>
        /// <param name="value">The value.</param>
        /// <param name="formattedValue">The formatted value.</param>
        /// <param name="displayFormat">The display format</param>
        void SetValue(object value, string formattedValue, string displayFormat);
    }
}
