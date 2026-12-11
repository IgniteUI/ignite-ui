using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing a hierarchy level metadata for FlatDataSource.
    /// </summary>
    public class LevelMetadata : ModelBase
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public LevelMetadata()
        {
        }
        #endregion //Constructor

        #region Public Properties

        /// <summary>
        /// Gets or sets the name.
        /// </summary>
        public string Name
        {
            get { return GetString("name"); }
            set { SetString("name", value); }
        }

        /// <summary>
        /// Gets or sets the caption.
        /// </summary>
        public string Caption
        {
            get { return GetString("caption"); }
            set { SetString("caption", value); }
        }

        /// <summary>
        /// Gets or sets the member provider function.
        /// </summary>
        public string MemberProvider
        {
            get { return GetJSLiteral("memberProvider"); }
            set { SetJSLiteral("memberProvider", value); }
        }

        #endregion //Public Properties
    }
}