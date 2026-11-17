using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Runtime.Serialization;
using System.Runtime.Serialization.Json;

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
        /// Transaction type. Can be either "cell" or "row"
        /// </summary>
        [DataMember]
        public string type; // transaction type

        /// <summary>
        /// transaction row object (can be any concrete type) 
        /// </summary>
        [DataMember]
        public T row; // row object

        /// <summary>
        ///  cell value in case type = "cell"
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