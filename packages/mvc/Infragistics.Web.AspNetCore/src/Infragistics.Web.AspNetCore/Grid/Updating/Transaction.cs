using System;
using System.Linq;
using System.Collections.Generic;
using System.Text;
using System.Runtime.Serialization;
using System.Xml.Serialization;
namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Transaction wrapper
    /// </summary>
    /// <typeparam name="T"></typeparam>
    [DataContract]
    public class Transaction<T> where T : class
    {
        /// <summary>
        /// transaction ID
        /// </summary>
        [DataMember]
        public string tid; // transaction id

        /// <summary>
        /// Transaction Type. Can be either "cell" or "row"
        /// </summary>
        [DataMember]
        public string type; // transaction Type

        /// <summary>
        /// transaction row object (can be any concrete Type) 
        /// </summary>
        [DataMember]
        public T row; // row object

        /// <summary>
        ///  cell value in case Type = "cell"
        /// </summary>
        [DataMember]
        public string value; // cell valu

        /// <summary>
        /// row id 
        /// </summary>
        [DataMember]
        public string rowId; // row id

        /// <summary>
        /// column key
        /// </summary>
        [DataMember]
        public string col; // column key

		  /// <summary>
		  /// child grid key
		  /// </summary>
		  [DataMember]
		  public string layoutKey;

		  /// <summary>
		  /// key of the parent row
		  /// </summary>
		  [DataMember]
		  public string parentRowId; // parent row key
    }
}