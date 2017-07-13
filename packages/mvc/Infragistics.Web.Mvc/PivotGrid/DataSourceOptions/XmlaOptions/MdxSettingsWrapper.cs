using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="MdxSettings"/> model.
    /// </summary>
    public class MdxSettingsWrapper
    {
        #region Public properties
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public MdxSettings Model { get; set; }
        #endregion

        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="model"></param>
        public MdxSettingsWrapper(MdxSettings model)
        {
            this.Model = model;
        }
        #endregion //Constructor

        #region Setters (Chaining)
        /// <summary>
        /// Sets the MDX settings model <see cref="MdxSettings.NonEmptyOnRows"/>
        /// </summary>
        /// <param name="nonEmptyOnRows"></param>
        /// <returns>self</returns>
        public MdxSettingsWrapper NonEmptyOnRows(bool nonEmptyOnRows)
        {
            this.Model.NonEmptyOnRows = nonEmptyOnRows;
            return this;
        }

        /// <summary>
        /// Sets the MDX settings model <see cref="MdxSettings.NonEmptyOnColumns"/>
        /// </summary>
        /// <param name="nonEmptyOnColumns"></param>
        /// <returns>self</returns>
        public MdxSettingsWrapper NonEmptyOnColumns(bool nonEmptyOnColumns)
        {
            this.Model.NonEmptyOnColumns = nonEmptyOnColumns;
            return this;
        }

        /// <summary>
        /// Sets the MDX settings model <see cref="MdxSettings.AddCalculatedMembersOnRows"/>
        /// </summary>
        /// <param name="addCalculatedMembersOnRows"></param>
        /// <returns>self</returns>
        public MdxSettingsWrapper AddCalculatedMembersOnRows(bool addCalculatedMembersOnRows)
        {
            this.Model.AddCalculatedMembersOnRows = addCalculatedMembersOnRows;
            return this;
        }

        /// <summary>
        /// Sets the MDX settings model <see cref="MdxSettings.AddCalculatedMembersOnColumns"/>
        /// </summary>
        /// <param name="addCalculatedMembersOnColumns"></param>
        /// <returns>self</returns>
        public MdxSettingsWrapper AddCalculatedMembersOnColumns(bool addCalculatedMembersOnColumns)
        {
            this.Model.AddCalculatedMembersOnColumns = addCalculatedMembersOnColumns;
            return this;
        }

        /// <summary>
        /// Sets the MDX settings model <see cref="MdxSettings.DimensionPropertiesOnRows"/>
        /// </summary>
        /// <param name="dimensionPropertiesOnRows"></param>
        /// <returns>self</returns>
        public MdxSettingsWrapper DimensionPropertiesOnRows(List<string> dimensionPropertiesOnRows)
        {
            this.Model.DimensionPropertiesOnRows = dimensionPropertiesOnRows;
            return this;
        }

        /// <summary>
        /// Sets the MDX settings model <see cref="MdxSettings.DimensionPropertiesOnColumns"/>
        /// </summary>
        /// <param name="dimensionPropertiesOnColumns"></param>
        /// <returns>self</returns>
        public MdxSettingsWrapper DimensionPropertiesOnColumns(List<string> dimensionPropertiesOnColumns)
        {
            this.Model.DimensionPropertiesOnColumns = dimensionPropertiesOnColumns;
            return this;
        }
        #endregion //Setters (Chaining)
    }
}