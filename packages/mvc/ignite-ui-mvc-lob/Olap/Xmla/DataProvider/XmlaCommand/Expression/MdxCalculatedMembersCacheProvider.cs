using System.Collections.Generic;
using Infragistics.Olap.Data;

namespace Infragistics.Olap.Xmla
{
    public class MdxCalculatedMembersCacheProvider : IMdxCalculatedMembersCacheProvider
    {
        private MdxCalculatedMembersCache _membersCache;
        public MdxCalculatedMembersCacheProvider(IList<IAreaItemViewModel> columns, IList<IAreaItemViewModel> rows, IList<IAreaItemViewModel> filters, IList<IAreaItemViewModel> measures)
        {
            this._membersCache = MdxCalculatedMembersCacheBuilder.CreateCalculatedMembersCache(columns, rows, filters, measures);
        }

        public MdxCalculatedMembersCache GetCalculatedMembersCache()
        {
            return this._membersCache;
        }

        private static class MdxCalculatedMembersCacheBuilder
        {
            public static MdxCalculatedMembersCache CreateCalculatedMembersCache(IList<IAreaItemViewModel> columns, IList<IAreaItemViewModel> rows, IList<IAreaItemViewModel> filters, IList<IAreaItemViewModel> measures)
            {
                MdxCalculatedMembersCache calculatedMembersCache = new MdxCalculatedMembersCache();

                ExtractCalculatedMembers(columns, calculatedMembersCache);
                ExtractCalculatedMembers(rows, calculatedMembersCache);
                ExtractCalculatedMembers(filters, calculatedMembersCache);
                ExtractCalculatedMembers(measures, calculatedMembersCache);

                return calculatedMembersCache;
            }

            private static void ExtractCalculatedMembers(IList<IAreaItemViewModel> areaItemsCollection, MdxCalculatedMembersCache calculatedMembersCache)
            {
                foreach (IAreaItemViewModel areaItemViewModel in areaItemsCollection)
                {
                    ICalculatedItemViewModel calculatedItemViewModel = areaItemViewModel as ICalculatedItemViewModel;
                    if (calculatedItemViewModel != null)
                    {
                        ICalculatedOlapElement calculatedElement = calculatedItemViewModel.Member;
                        calculatedMembersCache.AddMember(calculatedElement.UniqueName, calculatedElement.UniqueName, calculatedElement.Expression);
                    }
                }
            }
        }
    }
}