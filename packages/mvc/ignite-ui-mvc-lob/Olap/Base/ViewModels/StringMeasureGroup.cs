using System;
using Infragistics.Olap.Data;

namespace Infragistics.Olap
{
    /// <summary>
    /// Class used for saving the name of the cube
    /// </summary>
    internal class StringMeasureGroup : IMeasureGroup
    {
        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="StringMeasureGroup"/> class.
        /// </summary>
        /// <param name="name">The name of the measure group.</param>
		/// <param name="caption">The caption of the measure group.</param>
		/// <param name="description">The description of the measure group.</param>
        public StringMeasureGroup(string name, string caption, string description)
        {
            this.Name = name;
            this.Caption = caption;
            this.Description = description;
        }

        #endregion // Constructor

        #region Properties

		#region Implementation of IMeasureGroup		

        /// <summary>
		/// Gets the description of the measure group.
        /// </summary>
        /// <value>The description.</value>
        public string Description { get; private set; }

		#endregion // Implementation of IMeasureGroup

		#endregion // Properties

		#region IOlapElement Members

		/// <summary>
		/// Gets the name of the measure group.
		/// </summary>
		/// <value>The name of the measure group.</value>
		public string Name { get; private set; }

		/// <summary>
		/// Gets the caption of the measure group.
		/// </summary>
		/// <value>The caption.</value>
		public string Caption { get; private set; }

		public string UniqueName
		{
			get { return this.Name; }
		}

		#endregion
	}
}
