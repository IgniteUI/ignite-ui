#region using
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;
using System;
using System.Threading.Tasks;

#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Custom extension of LargeJsonResult to handle total count or items in data used by async LoadOnDemand
    /// </summary>
    public class ComboJsonResult : LargeJsonResult
    {
        #region Members
        private ComboModel _combo;
        #endregion

        #region Constructor
        /// <summary>
        /// Constructor initializing maximum length, recursion limit, request behavior, combo and data.
        /// </summary>
        /// <param name="combo">Reference to Combo</param>
        /// <param name="value">value</param>
        public ComboJsonResult(ComboModel combo, object value) : base(value)
        {
            this._combo = combo;
            Value = value;
        }
        #endregion

        #region ExecuteResult
        /// <summary>
        /// override set response Types and the instantiation of the JavaScriptSerializer
        /// </summary>
        /// <param name="context"></param>
        public override Task ExecuteResultAsync(ActionContext context)
        {
            if (context == null)
                throw new System.ArgumentNullException("context");
            Microsoft.AspNetCore.Http.HttpResponse response = context.HttpContext.Response;
            if (ContentType == null)
            {
                response.ContentType = "application/json";
            }
                

            if (Value != null)
            {
                string str = JsonConvert.SerializeObject(Value);
                if (this._combo != null)
                {
                    int len = (str == null) ? 0 : str.Length;
                    int totalCount = this._combo.totalCount;
                    // insert extra item in array which represents total number of rows used by LoadOnDemand
                    // that item will be removed on client, so, dataSource gets correct number of rows
                    if (len > 2 && str[len - 1] == ']' && (totalCount != this._combo.totalCountAll || (this._combo.pageSize > 0 && this._combo.pageSize < totalCount)))
                        str = str.Substring(0, len - 1) + ",{\":totals:\":\"" + totalCount + ":" + this._combo.totalCountAll + "\"}]";
                }
                var bytes = System.Text.Encoding.UTF8.GetBytes(str);
                response.Body.WriteAsync(bytes, 0, bytes.Length);

            }
            return Task.FromResult(true);

        }
    }
    #endregion
}
