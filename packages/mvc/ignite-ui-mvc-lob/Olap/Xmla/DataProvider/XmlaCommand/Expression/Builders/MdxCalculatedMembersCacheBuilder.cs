using System.Collections.Generic;
using Infragistics.Olap.Data;

namespace Infragistics.Olap.Xmla
{
    //internal static class MdxCalculatedMembersCacheBuilder
    //{
    //    public static MdxCalculatedMembersCache CreateCalculatedMembersCache(IList<IAreaItemViewModel> columns, IList<IAreaItemViewModel> rows, IList<IAreaItemViewModel> filters, IList<IAreaItemViewModel> measures)
    //    {
    //        MdxCalculatedMembersCache calculatedMembersCache = new MdxCalculatedMembersCache();

    //        ExtractCalculatedMembers(columns, calculatedMembersCache);
    //        ExtractCalculatedMembers(rows, calculatedMembersCache);
    //        ExtractCalculatedMembers(filters, calculatedMembersCache);
    //        ExtractCalculatedMembers(measures, calculatedMembersCache);

    //        return calculatedMembersCache;
    //    }

    //    private static void ExtractCalculatedMembers(IList<IAreaItemViewModel> areaItemsCollection, MdxCalculatedMembersCache calculatedMembersCache)
    //    {
    //        foreach (IAreaItemViewModel areaItemViewModel in areaItemsCollection)
    //        {
    //            ICalculatedItemViewModel calculatedItemViewModel = areaItemViewModel as ICalculatedItemViewModel;
    //            if (calculatedItemViewModel != null)
    //            {
    //                ICalculatedOlapElement calculatedElement = calculatedItemViewModel.Member;
    //                calculatedMembersCache.AddMember(calculatedElement.UniqueName, calculatedElement.UniqueName, calculatedElement.Expression);
    //            }
    //        }
    //    }
    //}
}