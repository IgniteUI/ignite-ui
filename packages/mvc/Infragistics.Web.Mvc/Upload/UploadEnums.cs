using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Enum containing the upload modes.
	/// </summary>
	public enum UploadMode
	{
		/// <summary>
		/// Single file upload.
		/// </summary>
		Single = 0,

		/// <summary>
		/// Multiple file upload.
		/// </summary>
		Multiple = 1
	}

	/// <summary>
	/// Enum containing the units to be used for the file size metric. 
	/// </summary>
	public enum UploadSizeMetric
	{
		/// <summary>
		/// The file size will be presented in bytes.
		/// </summary>
		Bytes = 1,

		/// <summary>
		/// The file size will be presented in kilobytes.
		/// </summary>
		KBytes = 2,

		/// <summary>
		/// The file size will be presented in megabytes.
		/// </summary>
		MBytes = 3,

		/// <summary>
		/// The file size will be presented in gigabytes.
		/// </summary>
		GBytes = 4,

		/// <summary>
		/// The file size will be presented in the largest posible unit in which the quantity will be more than 1.
		/// For example a file with size of 2048 bytes will be presented as 2KB.
		/// </summary>
		Auto = 5
	}
}