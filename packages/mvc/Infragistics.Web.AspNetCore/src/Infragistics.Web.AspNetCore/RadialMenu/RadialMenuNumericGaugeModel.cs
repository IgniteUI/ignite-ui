using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;


namespace Infragistics.Web.Mvc
{
    public partial class RadialMenuNumericGaugeModel
        : RadialMenuItemBaseModel
    {
        /// <summary>
        /// Returns "numericgauge".
        /// </summary>
        protected override string ItemType
        {
            get { return "numericgauge"; }
        }

        /// <summary>
        /// The pending value for the item
        /// </summary>
        public double? PendingValue
        {
            get
            {
                return GetDouble("pendingValue");
            }
            set
            {
                SetDouble("pendingValue", value);
            }
        }

        /// <summary>
        /// Gets or sets the space separated list of double values representing the tick marks
        /// </summary>
        /// <value>The space separated list of double values representing the tick marks.</value>
        public List<double> Ticks
        {
            get
            {
                return GetIEnumerable<List<double>>("ticks");
            }
            set
            {
                SetIEnumerable<List<double>>("ticks", value);
            }
        }

        /// <summary>
        /// Gets or sets the starting color of the track within the item.
        /// </summary>
        /// <value>The color of the item.</value>
        public string TrackStartColor
        {
            get
            {
                return GetString("trackStartColor");
            }
            set
            {
                SetString("trackStartColor", value);
            }
        }

        /// <summary>
        /// Gets or sets the ending color of the track within the item.
        /// </summary>
        /// <value>The color of the item.</value>
        public string TrackEndColor
        {
            get
            {
                return GetString("trackEndColor");
            }
            set
            {
                SetString("trackEndColor", value);
            }
        }


        /// <summary>
        /// The value for the item
        /// </summary>
        public double? Value
        {
            get
            {
                return GetDouble("value");
            }
            set
            {
                SetDouble("value", value);
            }
        }
    }
}