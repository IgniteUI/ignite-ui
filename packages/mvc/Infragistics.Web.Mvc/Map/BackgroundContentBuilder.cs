using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Provides a fluent interface for adding various Background Content to a chart.
    /// </summary>
    public class BackgroundContentBuilder
    {
        private BackgroundContentModel _bg;

       /// <summary>
       /// Gets the background content that have been set to add to chart.
       /// </summary>
        public BackgroundContentModel BackgroundContent
        {
            get
            {
                return this._bg;
            }
        }

        /// <summary>
        /// Creates a Bing Maps Background Content to add to the map.
        /// </summary>
        /// <returns>A wrapper to fluently build the background content.</returns>
        public BingMaps BingMaps(string key)
        {
            var bg = new BingMaps();     
            this._bg = bg.Model;
            bg.Model.Key = key;
            return bg;
        }

        /// <summary>
        /// Creates a Cloud Made Maps Background Content to add to the map.
        /// </summary>
        /// <returns>A wrapper to fluently build the background content.</returns>
        public CloudMadeMaps CloudMadeMaps(string key)
        {
            var bg = new CloudMadeMaps();
            this._bg = bg.Model;
            bg.Model.Key = key;
            return bg;
        }

        /// <summary>
        /// Creates a Open Street Maps Background Content to add to the map.
        /// </summary>
        /// <returns>A wrapper to fluently build the background content.</returns>
        public OpenStreetMaps OpenStreetMaps()
        {
            var bg = new OpenStreetMaps();
            this._bg = bg.Model;
            return bg;
        }
    }
}