using System.Collections.Generic;

namespace Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008
{
    /// <summary>
    /// Contains a set of tuples used to represent a single axis in a multidimensional dataset contained by an <see cref="Axes"/> element.
    /// </summary>
    /// <remarks>
    /// The content of the Axis element varies depending on the value of the AxisFormat XMLA property used by the Execute method.
    /// <br /><br /><b>TupleFormat</b><br />
    /// When a client application sets the AxisFormat property to TupleFormat, an axis is represented as a set of tuples. Each Axis element contains a Tuples element that represents the set of tuples on that axis. Each tuple is represented by using a Tuple element that contains Member elements from every hierarchy on the axis.
    /// <br /><br /><b>ClusterFormat</b><br />
    /// When a client application sets the AxisFormat property to ClusterFormat, the members on each axis are divided into clusters in which each cluster represents a cross-product between ordered sets of members from each hierarchy. Each Axis element consists of one or more CrossProduct elements. Every CrossProduct element contains a Members element for each hierarchy on the axis.
    /// <br /><br /><b>CustomFormat</b><br />
    /// When a client application sets the AxisFormat property to CustomFormat, the value is treated the same as the TupleFormat value by an Analysis Services instance.
    /// </remarks>
    public class Axis
    {
        #region Constants

        /// <summary>
        /// The name of the tag for Axis element
        /// </summary>
        public const string TagName = "Axis";

        /// <summary>
        /// The name of the "name" attribute
        /// </summary>
        public const string NameAttribute = "name";

        #endregion // Constants

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="Axis"/> class.
        /// </summary>
        /// <param name="name">The name of the Axis.</param>
        /// <param name="setTypes">Collection of sets.</param>
        public Axis(string name, IEnumerable<ISetType> setTypes)
        {
            this.Name = name;
            this.SetTypes = setTypes;
        }

        #endregion // Constructors

        #region Properties

        /// <summary>
        /// Gets the name of the Axis.
        /// </summary>
        /// <value>The name of the Axis.</value>
        public string Name { get; private set; }

        /// <summary>
        /// Gets the collection of sets defined in the Axis .
        /// </summary>
        /// <value>Collection of sets defined in the Axis.</value>
        public IEnumerable<ISetType> SetTypes { get; private set; }

        #endregion // Properties
    }
}