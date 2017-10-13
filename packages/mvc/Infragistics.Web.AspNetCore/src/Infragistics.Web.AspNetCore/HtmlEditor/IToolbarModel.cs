using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// 
	/// </summary>
	public interface IToolbarModel
	{
		/// <summary>
		/// Gets the name.
		/// </summary>
        string Name 
        { 
            get; 
        }

        /// <summary>
        /// Gets the name.
        /// </summary>
        string DisplayName
        {
            get;
        }

        /// <summary>
        /// Gets or sets the width.
        /// </summary>
        /// <value>
        /// The width.
        /// </value>
        string Width 
        { 
            get; 
            set; 
        }

        /// <summary>
        /// Gets or sets the height.
        /// </summary>
        /// <value>
        /// The height.
        /// </value>
        string Height 
        { 
            get; 
            set; 
        }

        /// <summary>
        /// Gets or sets a value indicating whether [allow collapsing].
        /// </summary>
        /// <value>
        ///   <c>true</c> if [allow collapsing]; otherwise, <c>false</c>.
        /// </value>
        bool? AllowCollapsing
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or sets the collapse button icon.
        /// </summary>
        /// <value>
        /// The collapse button icon.
        /// </value>
        string CollapseButtonIcon
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or sets the expand button icon.
        /// </summary>
        /// <value>
        /// The expand button icon.
        /// </value>
        string ExpandButtonIcon
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or sets a value indicating whether this <see cref="IToolbarModel"/> is expanded.
        /// </summary>
        /// <value>
        ///   <c>true</c> if expanded; otherwise, <c>false</c>.
        /// </value>
        bool? Expanded
        {
            get;
            set;
        }
	}
}
