using System;
using Infragistics.Olap.Data;

namespace Infragistics.Olap
{
    /// <summary>
    /// Class used for saving the name of the cube
    /// </summary>
    internal class StringCube : ICube
    {
        #region Members

        #endregion // Members

        #region Constructor
       
        /// <summary>
        /// Initializes a new instance of the <see cref="StringCube"/> class. 
        /// </summary>
        /// <param name="name">
        /// The name of the cube.
        /// </param>
        public StringCube(string name)
        {
            this.Name = name;
        }

        #endregion // Constructor

        #region Implementation of ICube

        /// <summary>
        /// Gets the name of the catalog this cube belongs to.
        /// </summary>
        public string CatalogName
        {
            get;
            private set;
        }

        /// <summary>
        /// Gets the name of the cube.
        /// </summary>
        /// <value>The name of the Cube.</value>
        public string Name { get; private set; }

        /// <summary>
        /// Gets the unique name of the element.
        /// </summary>
        /// <value>The unique name of the element.</value>
        public string UniqueName
        {
            get { return this.Name; }
        }

        /// <summary>
        /// Gets the caption of the cube.
        /// </summary>
        /// <value>The caption.</value>
        public string Caption
        {
            get { throw new NotImplementedException(); }
        }

        /// <summary>
        /// Gets the description of the cube.
        /// </summary>
        /// <value>The description.</value>
        public string Description
        {
            get { throw new NotImplementedException(); }
        }

        /// <summary>
        /// Gets an ReadOnlyCollection with the measures that are defined for the cube.
        /// </summary>
        /// <value>The measures.</value>
        public OlapElementCollection<IMeasure> Measures
        {
            get { throw new NotImplementedException(); }
        }

        /// <summary>
        /// Gets an ReadOnlyCollection with the KPIs that are defined for the cube.
        /// </summary>
        /// <value>
        /// The KPIs.
        /// </value>
        /// <exception cref="System.NotImplementedException"></exception>
        public OlapElementCollection<IKpi> Kpis
        {
            get { throw new NotImplementedException(); }
        }

        /// <summary>
        /// Gets an ReadOnlyCollection with the dimensions that are defined for the cube.
        /// </summary>
        /// <value>The dimensions.</value>
        public OlapElementCollection<IDimension> Dimensions
        {
            get { throw new NotImplementedException(); }
        }

        /// <summary>
        /// Gets a measure dimension of a cube.
        /// </summary>
        public IDimension MeasureDimension
        {
            get { throw new NotImplementedException(); }
        }

        #endregion

		#region ICube Members


		public OlapElementCollection<IMeasureGroup> MeasureGroups
		{
			get { throw new NotImplementedException(); }
		}

		public System.Collections.Generic.Dictionary<IMeasureGroup, System.Collections.Generic.List<IDimension>> MeasureGroupDimensions
		{
			get { throw new NotImplementedException(); }
		}

		#endregion        
    }
}
