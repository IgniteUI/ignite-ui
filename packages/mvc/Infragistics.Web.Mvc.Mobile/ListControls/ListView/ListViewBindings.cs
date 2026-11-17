using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Collections;

namespace Infragistics.Web.Mvc.Mobile
{
    /// <summary>
    /// Model for the bindings used for data binding by the igTree
    /// </summary>
    public class ListViewBindings : MobileModelBase
    {
        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="ListViewBindings"/> class.
        /// </summary>
        public ListViewBindings()
        {

        }

        #endregion

        #region Properties

        /// <summary>
        /// Gets or sets the text key in the data source bindings.
        /// </summary>
		/// <value>The text key.</value>
		[Obsolete]
        public string TextKey
        {
            get
            {
                //return GetString("textKey");
				return TextKeyBinding.FieldName;
            }
            set
            {
                //SetString("textKey", value);
				TextKeyBinding.FieldName = value;
            }
        }

		/// <summary>
		/// A binding for the text key that allows setting of the field name, type, and format
		/// </summary>
		public ListViewCustomBinding TextKeyBinding
		{
			get
			{
				return GetModel<ListViewCustomBinding>("textKey");
			}
			set
			{
				SetModel<ListViewCustomBinding>("textKey", value);
			}
		}

        /// <summary>
        /// Gets or sets the image URL key in the data source bindings.
        /// </summary>
        /// <value>The image URL key.</value>
        public string ImageUrlKey
        {
            get
            {
                return GetString("imageUrlKey");
            }
            set
            {
                SetString("imageUrlKey", value);
            }
        }

        /// <summary>
        /// Gets or sets the navigate URL key in the data source bindings.
        /// </summary>
        /// <value>The navigate URL key.</value>
        public string NavigateUrlKey
        {
            get
            {
                return GetString("navigateUrlKey");
            }
            set
            {
                SetString("navigateUrlKey", value);
            }
        }

		/// <summary>
		/// Gets or sets the count key in the data source bindings.
		/// </summary>
		/// <value>The count key.</value>
		[Obsolete]
		public string CountKey
		{
			get
			{
				//return GetString("countKey");
				return CountKeyBinding.FieldName;
			}
			set
			{
				//SetString("countKey", value);
				CountKeyBinding.FieldName = value;
			}
		}

		/// <summary>
		/// A binding for the count key that allows setting of the field name, type, and format
		/// </summary>
		public ListViewCustomBinding CountKeyBinding
		{
			get
			{
				return GetModel<ListViewCustomBinding>("countKey");
			}
			set
			{
				SetModel<ListViewCustomBinding>("countKey", value);
			}
		}

		/// <summary>
		/// Gets or sets the header key.
		/// </summary>
		/// <value>The header key.</value>
		[Obsolete]
		public string HeaderKey
		{
			get
			{
				//return GetString("headerKey");
				return HeaderKeyBinding.FieldName;
			}
			set
			{
				//SetString("headerKey", value);
				HeaderKeyBinding.FieldName = value;
			}
		}

		/// <summary>
		/// A binding for the header key that allows setting of the field name, type, and format
		/// </summary>
		public ListViewCustomBinding HeaderKeyBinding
		{
			get
			{
				return GetModel<ListViewCustomBinding>("headerKey");
			}
			set
			{
				SetModel<ListViewCustomBinding>("headerKey", value);
			}
		}

		/// <summary>
		/// Gets or sets the description key.
		/// </summary>
		/// <value>The description key.</value>
		[Obsolete]
		public string DescriptionKey
		{
			get
			{
				//return GetString("descriptionKey");
				return DescriptionKeyBinding.FieldName;
			}
			set
			{
				//SetString("descriptionKey", value);
				DescriptionKeyBinding.FieldName = value;
			}
		}

		/// <summary>
		/// A binding for the description key that allows setting of the field name, type, and format
		/// </summary>
		public ListViewCustomBinding DescriptionKeyBinding
		{
			get
			{
				return GetModel<ListViewCustomBinding>("descriptionKey");
			}
			set
			{
				SetModel<ListViewCustomBinding>("descriptionKey", value);
			}
		}

		/// <summary>
		/// Gets or sets the isDivider key.
		/// </summary>
		/// <value>The isDivider key.</value>
		public string IsDividerKey
		{
			get
			{
				return GetString("isDividerKey");
			}
			set
			{
				SetString("isDividerKey", value);
			}
		}

		/// <summary>
		/// Gets or sets the primary key.
		/// </summary>
		/// <value>The primary key.</value>
		public string PrimaryKey
		{
			get
			{
				return GetString("primaryKey");
			}
			set
			{
				SetString("primaryKey", value);
			}
		}

		/// <summary>
		/// Gets or sets the foreign key.
		/// </summary>
		/// <value>The foreign key.</value>
		public string ForeignKey
		{
			get
			{
				return GetString("foreignKey");
			}
			set
			{
				SetString("foreignKey", value);
			}
		}

		/// <summary>
		/// Gets or sets the title key.
		/// </summary>
		/// <value>The title key.</value>
		public string DetailsTitleKey
		{
			get
			{
				return GetString("detailsTitleKey");
			}
			set
			{
				SetString("detailsTitleKey", value);
			}
		}

		
		/// <summary>
		/// Gets or sets the custom bindings collection.
		/// </summary>
		/// <value>The custom bindings collection.</value>
		public List<ListViewCustomBinding> CustomBindings
		{
			get
			{
				return GetIEnumerable<List<ListViewCustomBinding>>("customBindings");
			}
			set
			{
				SetIEnumerable<List<ListViewCustomBinding>>("customBindings", value);
			}
		}

        #endregion

		#region Helpers
		/// <summary>
		/// Returns all keys that are not null or empty
		/// </summary>
		public List<string> AllKeys
		{
			get
			{
				List<string> keys = new List<string>();
				if (!string.IsNullOrEmpty(this.TextKeyBinding.FieldName))
					keys.Add(this.TextKeyBinding.FieldName);
				if (!string.IsNullOrEmpty(this.NavigateUrlKey))
					keys.Add(this.NavigateUrlKey);
				if (!string.IsNullOrEmpty(this.ImageUrlKey))
					keys.Add(this.ImageUrlKey);
				if (!string.IsNullOrEmpty(this.CountKeyBinding.FieldName))
					keys.Add(this.CountKeyBinding.FieldName);
				if (!string.IsNullOrEmpty(this.HeaderKeyBinding.FieldName))
					keys.Add(this.HeaderKeyBinding.FieldName);
				if (!string.IsNullOrEmpty(this.DescriptionKeyBinding.FieldName))
					keys.Add(this.DescriptionKeyBinding.FieldName);
				if (!string.IsNullOrEmpty(this.DetailsTitleKey))
					keys.Add(this.DetailsTitleKey);
				if (!string.IsNullOrEmpty(this.IsDividerKey))
					keys.Add(this.IsDividerKey);
				if (!string.IsNullOrEmpty(this.PrimaryKey))
					keys.Add(this.PrimaryKey);
				if (!string.IsNullOrEmpty(this.ForeignKey))
					keys.Add(this.ForeignKey);
				if (this.CustomBindings != null)
				{
					foreach (ListViewCustomBinding custom in this.CustomBindings)
					{
						if (!string.IsNullOrEmpty(custom.FieldName))
							keys.Add(custom.FieldName);
					}
				}
				return keys;
			}
		}

		internal string GetDataType(string fieldName)
		{
			if (fieldName == this.IsDividerKey)
				return "bool";
			if (fieldName == this.CountKeyBinding.FieldName)
				return "number";
			if (fieldName == this.TextKeyBinding.FieldName && !string.IsNullOrEmpty(this.TextKeyBinding.DataType))
				return this.TextKeyBinding.DataType;
			if (fieldName == this.DescriptionKeyBinding.FieldName && !string.IsNullOrEmpty(this.DescriptionKeyBinding.DataType))
				return this.DescriptionKeyBinding.DataType;
			if (fieldName == this.HeaderKeyBinding.FieldName && !string.IsNullOrEmpty(this.HeaderKeyBinding.DataType))
				return this.HeaderKeyBinding.DataType;
			foreach (ListViewCustomBinding binding in this.CustomBindings)
			{
				if (binding.FieldName == fieldName)
					return binding.DataType;
			}
			return "string";
		}

		internal bool IsEmpty
		{
			get
			{
				return string.IsNullOrEmpty(this.TextKeyBinding.FieldName) &&
				string.IsNullOrEmpty(this.NavigateUrlKey) &&
				string.IsNullOrEmpty(this.ImageUrlKey) &&
				string.IsNullOrEmpty(this.CountKeyBinding.FieldName) &&
				string.IsNullOrEmpty(this.HeaderKeyBinding.FieldName) &&
				string.IsNullOrEmpty(this.DescriptionKeyBinding.FieldName) &&
				string.IsNullOrEmpty(this.DetailsTitleKey) &&
				string.IsNullOrEmpty(this.IsDividerKey) &&
				string.IsNullOrEmpty(this.PrimaryKey) &&
				string.IsNullOrEmpty(this.ForeignKey) &&
				(this.CustomBindings == null || this.CustomBindings.Count == 0);
			}
		}

		private Hashtable _nullableFields;
		/// <summary>
		/// A hashtable to store the keys of bindings which are null
		/// </summary>
		internal Hashtable NullableFields
		{
			get
			{
				if (_nullableFields == null)
					_nullableFields = new Hashtable();
				return _nullableFields;
			}
		}
		#endregion
	}
}