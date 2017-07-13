using System;
using System.Collections;
using System.Collections.Generic;
using System.Reflection;
using System.Linq.Expressions;
using System.Web;
using System.Web.Mvc;

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// 
	/// </summary>
	/// <typeparam name="T"></typeparam>
	public class ListViewBindingsWrapper<T> where T : class
	{
		private ListViewBindings _bindings;

		/// <summary>
		/// default constructor
		/// </summary>
		public ListViewBindingsWrapper()
		{
			_bindings = new ListViewBindings();
		}
		#region Lambdas
		/*
		/// <summary>
		///  Lambda expression
		/// </summary>
		/// <param name="propSpec"></param>
		/// <typeparam name="TProperty"></typeparam>
		/// <returns></returns>
		public ListViewBindingsWrapper<T> For<TProperty>(Expression<Func<T, TProperty>> propSpec, BindingType type)
		{
			var e = propSpec.Body as MemberExpression;

			var t = typeof(TProperty);
			var key = e.Member.Name;

			if (type == BindingType.Custom)
			{
				var customBinding = new ListViewCustomBinding(key, DataUtils.GetColumnType(t));
				this._bindings.CustomBindings.Add(customBinding);
			}
			else
			{
				this._bindings.GetType().GetProperty(type.ToString()).SetValue(this._bindings, key, null);
			}
			return this;
		}*/
		#endregion // Lambdas

		#region Setters (for Chaining)

		#region TextKey
		/// <summary>
		/// Sets the bindings model <see cref="ListViewBindings.TextKey"/>.
		/// </summary>
		/// <param name="textKey">The text key.</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> TextKey(string textKey)
		{
			this._bindings.TextKeyBinding.FieldName = textKey;
			return this;
		}

		/// <summary>
		/// Sets the bindings model <see cref="ListViewBindings.TextKey"/>.
		/// </summary>
		/// <param name="textKey">The text key.</param>
		/// <param name="dataType">The data type of this binding</param>
		/// <param name="format">The format for this binding</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> TextKey(string textKey, string dataType, string format)
		{
			this._bindings.TextKeyBinding.FieldName = textKey;
			this._bindings.TextKeyBinding.DataType = dataType;
			this._bindings.TextKeyBinding.Format = format;
			return this;
		}

		/// <summary>
		/// Sets the bindings model <see cref="ListViewBindings.TextKey"/>.
		/// </summary>
		/// <param name="propSpec">The property to create a binding for</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> TextKeyFor<TProperty>(Expression<Func<T, TProperty>> propSpec)
		{
			return this.TextKeyFor(propSpec, "");
		}

		/// <summary>
		/// Sets the bindings model <see cref="ListViewBindings.TextKey"/>.
		/// </summary>
		/// <param name="propSpec">The property to create a binding for</param>
		/// <param name="format">The format for this binding</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> TextKeyFor<TProperty>(Expression<Func<T, TProperty>> propSpec, string format)
		{
			var e = propSpec.Body as MemberExpression;
			var t = typeof(TProperty);
			var key = e.Member.Name;
			this._bindings.TextKeyBinding.FieldName = key;
			this._bindings.TextKeyBinding.DataType = DataUtils.GetBindingType(t);
			this._bindings.TextKeyBinding.Format = format;
			return this;
		}
		#endregion

		#region ImageUrlKey
		/// <summary>
		/// Sets the list view bindings model <see cref="ListViewBindings.ImageUrlKey"/>.
		/// </summary>
		/// <param name="imgUrlKey">The img URL key.</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> ImageUrlKey(string imgUrlKey)
		{
			this._bindings.ImageUrlKey = imgUrlKey;
			return this;
		}

		/// <summary>
		/// Sets the bindings model <see cref="ListViewBindings.ImageUrlKey"/>.
		/// </summary>
		/// <param name="propSpec">The property to create a binding for</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> ImageUrlKeyFor<TProperty>(Expression<Func<T, TProperty>> propSpec)
		{
			var e = propSpec.Body as MemberExpression;
			var t = typeof(TProperty);
			var key = e.Member.Name;
			this._bindings.ImageUrlKey = key;
			return this;
		}
		#endregion

		#region NavigateUrlKey
		/// <summary>
		/// Sets the list view bindings _bindings <see cref="ListViewBindings.NavigateUrlKey"/>.
		/// </summary>
		/// <param name="navigateUrlKey">The navigate URL key.</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> NavigateUrlKey(string navigateUrlKey)
		{
			this._bindings.NavigateUrlKey = navigateUrlKey;
			return this;
		}

		/// <summary>
		/// Sets the bindings model <see cref="ListViewBindings.NavigateUrlKey"/>.
		/// </summary>
		/// <param name="propSpec">The property to create a binding for</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> NavigateUrlKeyFor<TProperty>(Expression<Func<T, TProperty>> propSpec)
		{
			var e = propSpec.Body as MemberExpression;
			var t = typeof(TProperty);
			var key = e.Member.Name;
			this._bindings.NavigateUrlKey = key;
			return this;
		}
		#endregion

		#region CountKey
		/// <summary>
		/// Sets the list view bindings model <see cref="ListViewBindings.CountKey"/>.
		/// </summary>
		/// <param name="countKey">The count key.</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> CountKey(string countKey)
		{
			this._bindings.CountKeyBinding.FieldName = countKey;
			return this;
		}
		/// <summary>
		/// Sets the list view bindings model <see cref="ListViewBindings.CountKey"/>.
		/// </summary>
		/// <param name="countKey">The count key.</param>
		/// <param name="format">The format for this binding</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> CountKey(string countKey, string format)
		{
			this._bindings.CountKeyBinding.FieldName = countKey;
			this._bindings.CountKeyBinding.Format = format;
			return this;
		}

		/// <summary>
		/// Sets the bindings model <see cref="ListViewBindings.CountKey"/>.
		/// </summary>
		/// <param name="propSpec">The property to create a binding for</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> CountKeyFor<TProperty>(Expression<Func<T, TProperty>> propSpec)
		{
			return this.CountKeyFor(propSpec, "");
		}

		/// <summary>
		/// Sets the bindings model <see cref="ListViewBindings.CountKey"/>.
		/// </summary>
		/// <param name="propSpec">The property to create a binding for</param>
		/// <param name="format">The format for this binding</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> CountKeyFor<TProperty>(Expression<Func<T, TProperty>> propSpec, string format)
		{
			var e = propSpec.Body as MemberExpression;
			var t = typeof(TProperty);
			var key = e.Member.Name;
			this._bindings.CountKeyBinding.FieldName = key;
			//this._bindings.CountKeyBinding.DataType = DataUtils.GetBindingType(t);
			this._bindings.CountKeyBinding.Format = format;
			return this;
		}
		#endregion

		#region HeaderKey
		/// <summary>
		/// Sets the list view bindings model <see cref="ListViewBindings.HeaderKey"/>.
		/// </summary>
		/// <param name="headerKey">The header key.</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> HeaderKey(string headerKey)
		{
			this._bindings.HeaderKeyBinding.FieldName = headerKey;
			return this;
		}

		/// <summary>
		/// Sets the list view bindings model <see cref="ListViewBindings.HeaderKey"/>.
		/// </summary>
		/// <param name="textKey">The text key.</param>
		/// <param name="dataType">The data type of this binding</param>
		/// <param name="format">The format for this binding</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> HeaderKey(string textKey, string dataType, string format)
		{
			this._bindings.HeaderKeyBinding.FieldName = textKey;
			this._bindings.HeaderKeyBinding.DataType = dataType;
			this._bindings.HeaderKeyBinding.Format = format;
			return this;
		}

		/// <summary>
		/// Sets the bindings model <see cref="ListViewBindings.HeaderKey"/>.
		/// </summary>
		/// <param name="propSpec">The property to create a binding for</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> HeaderKeyFor<TProperty>(Expression<Func<T, TProperty>> propSpec)
		{
			return this.HeaderKeyFor(propSpec, "");
		}

		/// <summary>
		/// Sets the bindings model <see cref="ListViewBindings.HeaderKey"/>.
		/// </summary>
		/// <param name="propSpec">The property to create a binding for</param>
		/// <param name="format">The format for this binding</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> HeaderKeyFor<TProperty>(Expression<Func<T, TProperty>> propSpec, string format)
		{
			var e = propSpec.Body as MemberExpression;
			var t = typeof(TProperty);
			var key = e.Member.Name;
			this._bindings.HeaderKeyBinding.FieldName = key;
			this._bindings.HeaderKeyBinding.DataType = DataUtils.GetBindingType(t);
			this._bindings.HeaderKeyBinding.Format = format;
			return this;
		}
		#endregion

		#region DescriptionKey
		/// <summary>
		/// Sets the list view bindings model <see cref="ListViewBindings.DescriptionKey"/>.
		/// </summary>
		/// <param name="descriptionKey">The description key.</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> DescriptionKey(string descriptionKey)
		{
			this._bindings.DescriptionKeyBinding.FieldName = descriptionKey;
			return this;
		}
		/// <summary>
		/// Sets the list view bindings model <see cref="ListViewBindings.DescriptionKey"/>.
		/// </summary>
		/// <param name="textKey">The text key.</param>
		/// <param name="dataType">The data type of this binding</param>
		/// <param name="format">The format for this binding</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> DescriptionKey(string textKey, string dataType, string format)
		{
			this._bindings.DescriptionKeyBinding.FieldName = textKey;
			this._bindings.DescriptionKeyBinding.DataType = dataType;
			this._bindings.DescriptionKeyBinding.Format = format;
			return this;
		}

		/// <summary>
		/// Sets the bindings model <see cref="ListViewBindings.DescriptionKey"/>.
		/// </summary>
		/// <param name="propSpec">The property to create a binding for</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> DescriptionKeyFor<TProperty>(Expression<Func<T, TProperty>> propSpec)
		{
			return this.DescriptionKeyFor(propSpec, "");
		}
		/// <summary>
		/// Sets the bindings model <see cref="ListViewBindings.DescriptionKey"/>.
		/// </summary>
		/// <param name="propSpec">The property to create a binding for</param>
		/// <param name="format">The format for this binding</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> DescriptionKeyFor<TProperty>(Expression<Func<T, TProperty>> propSpec, string format)
		{
			var e = propSpec.Body as MemberExpression;
			var t = typeof(TProperty);
			var key = e.Member.Name;
			this._bindings.DescriptionKeyBinding.FieldName = key;
			this._bindings.DescriptionKeyBinding.DataType = DataUtils.GetBindingType(t);
			this._bindings.DescriptionKeyBinding.Format = format;
			return this;
		}

		#endregion

		#region DetailsTitleKey
		/// <summary>
		/// Sets the list view bindings model <see cref="ListViewBindings.DetailsTitleKey"/>.
		/// </summary>
		/// <param name="detailsTitleKey">The detailsTitle key.</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> DetailsTitleKey(string detailsTitleKey)
		{
			this._bindings.DetailsTitleKey = detailsTitleKey;
			return this;
		}

		/// <summary>
		/// Sets the bindings model <see cref="ListViewBindings.DescriptionKey"/>.
		/// </summary>
		/// <param name="propSpec">The property to create a binding for</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> DetailsTitleKeyFor<TProperty>(Expression<Func<T, TProperty>> propSpec)
		{
			var e = propSpec.Body as MemberExpression;
			var t = typeof(TProperty);
			var key = e.Member.Name;
			this._bindings.DetailsTitleKey = key;
			return this;
		}
		#endregion

		#region IsDividerKey
		/// <summary>
		/// Sets the list view bindings model <see cref="ListViewBindings.IsDividerKey"/>.
		/// </summary>
		/// <param name="isDividerKey">The isDivider key.</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> IsDividerKey(string isDividerKey)
		{
			this._bindings.IsDividerKey = isDividerKey;
			return this;
		}

		/// <summary>
		/// Sets the bindings model <see cref="ListViewBindings.IsDividerKey"/>.
		/// </summary>
		/// <param name="propSpec">The property to create a binding for</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> IsDividerKeyFor<TProperty>(Expression<Func<T, TProperty>> propSpec)
		{
			var e = propSpec.Body as MemberExpression;
			var t = typeof(TProperty);
			var key = e.Member.Name;
			this._bindings.IsDividerKey = key;
			return this;
		}
		#endregion

		#region PrimaryKey
		/// <summary>
		/// Sets the list view bindings model <see cref="ListViewBindings.PrimaryKey"/>.
		/// </summary>
		/// <param name="primaryKey">The primary key.</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> PrimaryKey(string primaryKey)
		{
			this._bindings.PrimaryKey = primaryKey;
			return this;
		}

		/// <summary>
		/// Sets the bindings model <see cref="ListViewBindings.PrimaryKey"/>.
		/// </summary>
		/// <param name="propSpec">The property to create a binding for</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> PrimaryKeyFor<TProperty>(Expression<Func<T, TProperty>> propSpec)
		{
			var e = propSpec.Body as MemberExpression;
			var t = typeof(TProperty);
			var key = e.Member.Name;
			this._bindings.PrimaryKey = key;
			return this;
		}
		#endregion

		#region ForeignKey
		/// <summary>
		/// Sets the list view bindings model <see cref="ListViewBindings.ForeignKey"/>.
		/// </summary>
		/// <param name="foreignKey">The foreign key.</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> ForeignKey(string foreignKey)
		{
			this._bindings.ForeignKey = foreignKey;
			return this;
		}

		/// <summary>
		/// Sets the bindings model <see cref="ListViewBindings.ForeignKey"/>.
		/// </summary>
		/// <param name="propSpec">The property to create a binding for</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> ForeignKeyFor<TProperty>(Expression<Func<T, TProperty>> propSpec)
		{
			var e = propSpec.Body as MemberExpression;
			var t = typeof(TProperty);
			var key = e.Member.Name;
			this._bindings.ForeignKey = key;
			return this;
		}
		#endregion

		#region CustomBinding
		/// <summary>
		/// Adds a custom binding with the given data field and type.
		/// </summary>
		/// <param name="dataFieldName">The data field.</param>
		/// <param name="dataType">The type of field.</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> CustomBinding(string dataFieldName, string dataType)
		{
			return this.CustomBinding(dataFieldName, dataType, "");
		}

		/// <summary>
		/// Adds a custom binding with the given data field, type, and format.
		/// </summary>
		/// <param name="dataFieldName">The data field.</param>
		/// <param name="dataType">The type of field.</param>
		/// <param name="format">The format of field when it is displayed.</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> CustomBinding(string dataFieldName, string dataType, string format)
		{
			var customBinding = new ListViewCustomBinding(dataFieldName, dataType, format);
			this._bindings.CustomBindings.Add(customBinding);
			return this;
		}
		/// <summary>
		/// Adds a custom binding for the given property.
		/// </summary>
		/// <param name="propSpec">The property to create a binding for</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> CustomBindingFor<TProperty>(Expression<Func<T, TProperty>> propSpec)
		{
			return this.CustomBindingFor(propSpec, null);
		}
		/// <summary>
		/// Adds a custom binding for the given property.
		/// </summary>
		/// <param name="propSpec">The property to create a binding for</param>
		/// <param name="format">The format of field when it is displayed.</param>
		/// <returns>self</returns>
		public ListViewBindingsWrapper<T> CustomBindingFor<TProperty>(Expression<Func<T, TProperty>> propSpec, string format)
		{
			var e = propSpec.Body as MemberExpression;
			var t = typeof(TProperty);
			var key = e.Member.Name;
			var customBinding = new ListViewCustomBinding(key, DataUtils.GetBindingType(t));
			if (!string.IsNullOrEmpty(format))
				customBinding.Format = format;
			this._bindings.CustomBindings.Add(customBinding);
			return this;
		}
		#endregion

		#endregion

		#region Getter
		/// <summary>
		/// Returns the child layout generated from the lambda
		/// </summary>
		public ListViewBindings Bindings
		{
			get { return _bindings; }
		}

		#endregion


	}
	/*
	public enum BindingType
	{
		TextKey,
		ImageUrlKey,
		NavigateUrlKey,
		CountKey,
		HeaderKey,
		DescriptionKey,
		DetailsTitleKey,
		IsDividerKey,
		PrimaryKey,
		Custom
	}*/
}
