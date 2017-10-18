#region usings
using System;
using System.Collections.Generic;
using System.Linq;

using System.Reflection;
#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region WrappedGridResponse
    /// <summary>
    /// 
    /// </summary>
#if DNX4
    [Serializable]
#endif
    public class WrappedTreeGridResponse:WrappedGridResponse
	{
		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="data"></param>
		/// <param name="model"></param>
		public WrappedTreeGridResponse(object data, ITreeGridModel model): base(data, model)
		{
			
		}
		#endregion

		#region Methods
		public void SetExpansionState(Dictionary<object, bool> state)
		{

		}
		public void SetDataLevelPerRecord(int startLevel = 0) 
		{

		}
		#endregion

		#region Internal Methods
		#endregion
	}
	#endregion //WrappedGridResponse
}