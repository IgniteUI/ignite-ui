#region using
using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.ComponentModel;
#endregion

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// Class describing options available for the mobile content holders
	/// </summary>
	public abstract class ContentModel : MobileWidgetBase, IDisposable
	{
		#region private members
		private bool _disposed;
		private ViewContext _viewContext;
		private System.IO.TextWriter _writer;
		#endregion
		
		#region Constructor
		/// <summary>
		/// Create empty ContentModel
		/// </summary>
		public ContentModel()
			: base()
		{
		}
		/// <summary>
		/// Create ContentModel with the given context
		/// </summary>
		public ContentModel(ViewContext context)
			: base()
		{
			_viewContext = context;
			_writer = context.Writer;
		}
		#endregion // Constructor

		#region Public Properties

		/// <summary>
		/// Returns false and is hidden
		/// </summary>
		[EditorBrowsable(EditorBrowsableState.Never)]
		[Browsable(false)]
		public override bool? Mini
		{
			get
			{
				return false;
			}
			set
			{
				throw new NotSupportedException(string.Format(SR.GetString("LE_CannotSetPropertyMessage", "Mini", this.GetType().Name)));
			}
		}

		/// <summary>
		/// Returns false and is hidden
		/// </summary>
		[EditorBrowsable(EditorBrowsableState.Never)]
		[Browsable(false)]
		public override bool UseNative
		{
			get
			{
				return false;
			}
			set
			{
				throw new NotSupportedException(string.Format(SR.GetString("LE_CannotSetPropertyMessage", "UseNative", this.GetType().Name)));
			}
		}

		/// <summary>
		/// Returns empty string
		/// </summary>
		/// <returns></returns>
		public override string ToString()
		{
			return string.Empty;
		}

		#endregion // Public Properties

		#region internal methods
		internal void SetContext(ViewContext context)
		{
			_viewContext = context;
			_writer = context.Writer;
		}
		#endregion

		#region IDisposable Members
		void IDisposable.Dispose()
		{
			if (!this._disposed && this._writer != null)
			{
				this._disposed = true;
				this._writer.Write("</div>");
			}
		}

		#endregion
	}
}