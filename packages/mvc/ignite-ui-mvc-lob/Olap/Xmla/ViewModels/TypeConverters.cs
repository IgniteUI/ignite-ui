using System;
using System.Collections.ObjectModel;
using System.ComponentModel;
using System.Globalization;

namespace Infragistics.Olap
{
    /// <summary>
    /// This class make possible the cube to be set as a string containing 
    /// the name of the cube
    /// </summary>
    public class StringToDatabaseConverter : TypeConverter
    {
        #region Overrides

        #region CanConvertFrom

        /// <summary>
        /// Returns true if an <paramref name="sourceType"/> is type of <see cref="string"/>.
        /// </summary>
        /// <param name="context">An <see cref="ITypeDescriptorContext"/> that provides a format context.</param>
        /// <param name="sourceType">A <see cref="Type"/> that represents the type you want to convert from.</param>
        /// <returns><b>true</b> if this converter can perform the conversion; otherwise, <b>false</b>.</returns>
        public override bool CanConvertFrom(ITypeDescriptorContext context, Type sourceType)
        {
            return sourceType == typeof(string);
        }

        #endregion // CanConvertFrom

        #region ConvertFrom

        /// <summary>
        /// Converts the given object to type of <see cref="ObservableCollection{T}"/>, using the specified context and culture information.
        /// </summary>
        /// <param name="context">An <see cref="ITypeDescriptorContext"/> that provides a format context.</param>
        /// <param name="culture">The <see cref="CultureInfo"/> to use as the current culture.</param>
        /// <param name="value">The <see cref="Object"/> to convert.</param>
        /// <returns>An <see cref="Object"/> that represents the converted value.</returns>
        public override object ConvertFrom(ITypeDescriptorContext context, CultureInfo culture, object value)
        {
            return new StringDatabase(value as string);
        }

        #endregion // ConvertFrom

        #endregion // Overrides
    }

}
