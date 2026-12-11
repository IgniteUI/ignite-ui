using System;
using System.Collections.Generic;
using System.Text;
using Infragistics.Olap.Core.Data;

#if TINYCLR
using System.IGLinq;
#else
using System.Linq;
#endif
namespace Infragistics.Olap.Core
{
    internal class CubeMetaItemsCache
    {
        private IDictionary<string, System.Tuple<int, Member>> _membersCache = new Dictionary<string, Tuple<int, Member>>();
        private IDictionary<int, Member> _membersIdCache = new Dictionary<int, Member>();
        private IDictionary<string, IList<Member>> _membersForLevels = new Dictionary<string, IList<Member>>();
        private IDictionary<string, IList<Member>> _membersForMember = new Dictionary<string, IList<Member>>();
        private IDictionary<string, Measure> _measuresCache = new Dictionary<string, Measure>();
        private IDictionary<string, KpiMeasure> _kpiMeasuresCache = new Dictionary<string, KpiMeasure>();
        private IDictionary<string, bool> _loadedLevels = new Dictionary<string, bool>();
        private IDictionary<string, bool> _loadedHierarchies = new Dictionary<string, bool>();

        public IEnumerable<Measure> Measures { get; set; }
        public IEnumerable<KpiMeasure> KpiMeasures { get; set; }
        public IEnumerable<Dimension> DimensionItems { get; set; }
        public IEnumerable<Hierarchy> HierarchyItems { get; set; }
        public IEnumerable<Level> LevelItems { get; set; }
        public IEnumerable<Kpi> Kpis { get; set; }
        public IEnumerable<MeasureGroupDimension> MeasureGroupDimensions { get; set; }
        public MeasureGroupMetaItemsCache MeasureGroupDimensionsCache { get; set; }

        public bool IsLevelLoaded(string levelUniqueName)
        {
            bool loaded;
            if (!this._loadedLevels.TryGetValue(levelUniqueName, out loaded))
            {
                return false;
            }

            return loaded;
        }

        public void SetIsLevelLoaded(string levelUniqueName)
        {
            this._loadedLevels[levelUniqueName] = true;
        }

        public bool IsHierarchyLoaded(string hierarchyUniqueName)
        {
            bool loaded;
            if (!this._loadedHierarchies.TryGetValue(hierarchyUniqueName, out loaded))
            {
                return false;
            }

            return loaded;
        }

        public void SetIsHierarchyLoaded(string hierarchyUniqueName)
        {
            this._loadedHierarchies[hierarchyUniqueName] = true;
            foreach (var level in this.LevelItems.Where(l => l.HierarchyUniqueName == hierarchyUniqueName))
            {
                this.SetIsLevelLoaded(level.UniqueName);
            }
        }
        
        public bool IsMemberLoaded(string levelUniqueName)
        {
            return this._membersForMember.ContainsKey(levelUniqueName);
        }

        public int AddMember(Member member)
        {
            System.Tuple<int, Member> memberEntity;
            if (!this._membersCache.TryGetValue(member.UniqueName, out memberEntity))
            {
                int memberId = this._membersCache.Count;
                memberEntity = new Tuple<int, Member>(memberId, member);
                this._membersCache[member.UniqueName] = memberEntity;
                this._membersIdCache[memberId] = member;

                IList<Member> membersForLevel;
                if (!this._membersForLevels.TryGetValue(member.LevelUniqueName, out membersForLevel))
                {
                    membersForLevel = new ArrayListCollection<Member>();
                    this._membersForLevels[member.LevelUniqueName] = membersForLevel;
                }

                if (!string.IsNullOrEmpty(member.ParentUniqueName))
                {
                    IList<Member> membersForMember;
                    if (!this._membersForMember.TryGetValue(member.ParentUniqueName, out membersForMember))
                    {
                        membersForMember = new List<Member>();
                        this._membersForMember[member.ParentUniqueName] = membersForMember;
                    }

                    membersForMember.Add(member);
                }

                membersForLevel.Add(member);
            }

            return memberEntity.Item1;
        }

        public bool TryGetMemberOrdinal(string memberUniqueName, out int memberOrdinal)
        {
            System.Tuple<int, Member> memberEntity;
            if (this._membersCache.TryGetValue(memberUniqueName, out memberEntity))
            {
                memberOrdinal = memberEntity.Item1;
                return true;
            }

            memberOrdinal = -1;
            return false;
        }

        public bool TryGetMember(string memberUniqueName, out Member member)
        {
            System.Tuple<int, Member> memberEntity;
            if (this._membersCache.TryGetValue(memberUniqueName, out memberEntity))
            {
                member = memberEntity.Item2;
                return true;
            }

            member = null;
            return false;
        }

        public bool TryGetMember(int memberId, out Member member)
        {
            return this._membersIdCache.TryGetValue(memberId, out member);
        }

        public bool TryGetMembersForMember(string levelUniqueName, out IList<Member> members)
        {
            return this._membersForMember.TryGetValue(levelUniqueName, out members);
        }

        public bool TryGetMembersForLevel(string levelUniqueName, out IList<Member> members)
        {
            return this._membersForLevels.TryGetValue(levelUniqueName, out members);
        }

        public bool TryGetMeasure(string uniqueName, out Measure measure)
        {
            if (!this._measuresCache.TryGetValue(uniqueName, out measure))
            {
                measure = this.Measures.Where(m => m.UniqueName == uniqueName).FirstOrDefault();
                if (measure == null)
                {
                    return false;
                }

                this._measuresCache.Add(uniqueName, measure);
            }

            return true;
        }

        public bool TryGetKpiMeasure(string uniqueName, out KpiMeasure measure)
        {
            if (!this._kpiMeasuresCache.TryGetValue(uniqueName, out measure))
            {
                measure = this.KpiMeasures.Where(m => m.UniqueName == uniqueName).FirstOrDefault();
                if (measure == null)
                {
                    return false;
                }

                this._kpiMeasuresCache.Add(uniqueName, measure);
            }

            return true;
        }


    }
}
