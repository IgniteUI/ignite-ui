using System;
using System.Collections.ObjectModel;
using System.ComponentModel;
using System.Globalization;
using Infragistics.Olap;
using Infragistics.Olap.Data;
using Infragistics.Olap.Data.Base;

namespace Infragistics.Olap
{
    #region StringToAreaMembersCollectionConverter

    /// <summary>
    /// This class make possible the AreaMembers collection set as a string containing 
    /// the comma separated names of the members.
    /// </summary>
    public class StringToAreaMemberCollectionConverter : TypeConverter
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
            //List<StringAreaMember> members = new List<StringAreaMember>();
            //string names = value as string;
            //if (names != null)
            //{
            //    string[] uniqueNames = names.Split(',');
            //    for (int i = 0; i < uniqueNames.Length; i++)
            //    {
            //        members.Add(new StringAreaMember(uniqueNames[i]));
            //    }
            //}

            //return members;
            // return new StringAreaItem(value as string);
            if (value == null)
            {
                throw new ArgumentNullException("value");
            }

            AreaItemsCollection col = new AreaItemsCollection(new UniqueItemsCollectionsGroup<AreaItemsCollection>())
                {
                    InitialValue = value.ToString() 
                };
            return col;
        }

        #endregion // ConvertFrom

        #endregion // Overrides
    }

    #endregion // StringToAreaMembersCollectionConverter

    #region StringToCubeConverter

    /// <summary>
    /// This class make possible the cube to be set as a string containing 
    /// the name of the cube
    /// </summary>
    public class StringToCubeConverter : TypeConverter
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
            return new StringCube(value as string);
        }

        #endregion // ConvertFrom

        #endregion // Overrides
    }

    #endregion // StringToCubeConverter

    #region StringToMeasureGroupConverter

    /// <summary>
    /// This calss is used for selection of measure group by its name set as a string.
    /// </summary>
    public class StringToMeasureGroupConverter : TypeConverter
    {
        /// <summary>
        /// Returns whether the type converter can convert an object from the specified type to the type of this converter.
        /// </summary>
        /// <param name="context">An object that provides a format context.</param>
        /// <param name="sourceType">The type you want to convert from.</param>
        /// <returns><c>true</c> if this converter can perform the conversion; otherwise, <c>false</c>.</returns>
        public override bool CanConvertFrom(ITypeDescriptorContext context, Type sourceType)
        {
            return sourceType == typeof(string);
        }

        /// <summary>
        /// Converts from the specified value to the intended type of <see cref="StringMeasureGroup"/>.
        /// This instance keeps information about which measure group needs to be loaded after the information is loaded from the server.
        /// </summary>
        /// <param name="context">The format context that is used to convert the specified type.</param>
        /// <param name="culture">The culture to use for the result.</param>
        /// <param name="value">The value to convert.</param>
        /// <returns>The converted to type of <see cref="StringMeasureGroup"/> value.</returns>
        public override object ConvertFrom(ITypeDescriptorContext context, CultureInfo culture, object value)
        {
            if (value == null)
            {
                throw new ArgumentNullException("value");
            }

            string groupName = value.ToString();
            return new StringMeasureGroup(groupName, groupName, groupName);
        }
    }

    #endregion // StringToMeasureGroupConverter
}
