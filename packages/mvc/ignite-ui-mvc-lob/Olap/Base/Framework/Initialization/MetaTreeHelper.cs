using System;
using System.Collections.Generic;
using Infragistics.Olap.Core.Data;

#if TINYCLR
using System.IGLinq;
#else
using System.Linq;
#endif
namespace Infragistics.Olap.Core
{
    /// <summary>
    /// Exposes methods used to create the cube's metadata tree.
    /// </summary>
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
#endif
    internal static class MetaTreeHelper
    {
        /// <summary>
        /// Gets the list of <see cref="MetadataTreeItem"/> for all dimensions, loaded with all related metadata.
        /// </summary>
        /// <param name="dimensions">The list of source dimensions.</param>
        /// <param name="measures">The list of source measures.</param>
        /// <param name="hierarchies">The list of source hierarchies.</param>
        /// <param name="levels">The list of source levels.</param>
        /// <param name="createMeasureGroupFolders">if set to <c>true</c> [ignore measure groups].</param>
        /// <returns>
        /// The list of <see cref="MetadataTreeItem"/> items.
        /// </returns>
        public static IList<MetadataTreeItem> GetDimensionMetaItems(IEnumerable<Dimension> dimensions, IEnumerable<Measure> measures, IEnumerable<Kpi> kpis, IEnumerable<Hierarchy> hierarchies, IEnumerable<Level> levels, bool createMeasureGroupFolders, CubeMetaItemsCache itemsCache)
        {
            IList<MetadataTreeItem> metaItems = new List<MetadataTreeItem>();
            HierarchyItemPosition itemPosition = new HierarchyItemPosition();

            // do not remove initialization values because in JavaScript those stay null
            itemPosition.HierarchyIndex = 0;
            itemPosition.LevelIndex = 0;

            IList<Hierarchy> hierarchiesList = new List<Hierarchy>();
            foreach (var hierarchy in hierarchies)
            {
                hierarchiesList.Add(hierarchy);
            }

            IList<Level> levelsList = new List<Level>();
            foreach (var level in levels)
            {
                levelsList.Add(level);
            }

            foreach (Dimension dimension in dimensions)
            {
                IList<MetadataTreeItem> hierarchiesMetaItems =
                        MetaTreeHelper.GetHierarchyMetaItems(hierarchiesList, levelsList, dimension, itemPosition);

                if (dimension.DimensionType != DimensionType.Measure)
                {
                    MetadataTreeItem dimensionMetaItem = new MetadataTreeItem
                    {
                        Type = MetadataTreeItemType.Dimension,
                        Caption = dimension.Caption,
                        Item = dimension
                    };

                    MetaTreeHelper.SetMetaItemChildren(dimensionMetaItem, hierarchiesMetaItems);
                    metaItems.Add(dimensionMetaItem);
                }
                else
                {
                    MetadataTreeItem measuresMetaItem = MetaTreeHelper.GetMeasureMetadataItem(measures, dimension);
                    metaItems.Insert(0, measuresMetaItem);

                    if (kpis.Count() > 0)
                    {
                        KpiDimension kpiDimension = new KpiDimension() { Caption = "Kpis" };
                        MetadataTreeItem kpisMetaItem = MetaTreeHelper.GetKpiMetadataItem(kpis, kpiDimension, itemsCache);
                        kpisMetaItem.Type = MetadataTreeItemType.KpiRoot;
                        metaItems.Insert(1, kpisMetaItem);
                    }
                }
            }

            return metaItems;
        }

        /// <summary>
        /// Sets the <see cref="MetadataTreeItem.Children"/> array with the specified items from the list.
        /// </summary>
        /// <param name="metaItem">The item which children should be set.</param>
        /// <param name="children">The list of the children items.</param>
        public static void SetMetaItemChildren(MetadataTreeItem metaItem, IList<MetadataTreeItem> children)
        {
            if (children.Count > 0)
            {
                MetadataTreeItem[] folders =
                    children.Where(i => i.Type == MetadataTreeItemType.Group).OrderBy(i => i.Caption).ToArray();
                MetadataTreeItem[] items =
                    children.Where(i => i.Type != MetadataTreeItemType.Group).ToArray();

                MetadataTreeItem[] childrenArray = new MetadataTreeItem[folders.Length + items.Length];
                for (int i = 0; i < folders.Length; i++)
                {
                    childrenArray[i] = folders[i];
                }

                for (int i = 0; i < items.Length; i++)
                {
                    childrenArray[folders.Length + i] = items[i];
                }

                metaItem.Children = childrenArray;
            }
        }

        private static IList<MetadataTreeItem> GetHierarchyMetaItems(IList<Hierarchy> hierarchiesList, IList<Level> levelsList, Dimension dimension, HierarchyItemPosition itemPosition)
        {
            IDictionary<string, System.Tuple<MetadataTreeItem, IList<MetadataTreeItem>>> hierarchyFolders = new Dictionary<string, System.Tuple<MetadataTreeItem, IList<MetadataTreeItem>>>();
            IList<MetadataTreeItem> hierarchiesMetaItems = new List<MetadataTreeItem>();
            Hierarchy hierarchy = hierarchiesList[itemPosition.HierarchyIndex];

            while (hierarchy.DimensionUniqueName != dimension.UniqueName)
            {
                itemPosition.HierarchyIndex = itemPosition.HierarchyIndex + 1;
                hierarchy = hierarchiesList[itemPosition.HierarchyIndex];
            }

            while (hierarchy.DimensionUniqueName == dimension.UniqueName)
            {
                System.Tuple<MetadataTreeItem, IList<MetadataTreeItem>> upperTuple = null;
                if (!string.IsNullOrEmpty(hierarchy.HierarchyDisplayFolder))
                {
                    string folderNamePart = string.Empty;
                    string[] folderNames = MetaTreeHelper.ParseFolderPath(hierarchy.HierarchyDisplayFolder);

                    for (int i = 0; i < folderNames.Length; i++)
                    {
                        string folderName = folderNames[i];
                        folderNamePart += folderName + "\\";
                        System.Tuple<MetadataTreeItem, IList<MetadataTreeItem>> folderTuple;
                        if (!hierarchyFolders.TryGetValue(folderNamePart, out folderTuple))
                        {
                            MetadataTreeItem folderMetaItem = new MetadataTreeItem
                            {
                                Type = MetadataTreeItemType.Group,
                                Caption = folderName
                            };

                            folderTuple = new Tuple<MetadataTreeItem, IList<MetadataTreeItem>>(folderMetaItem, new List<MetadataTreeItem>());
                            hierarchyFolders.Add(folderNamePart, folderTuple);
                            if (upperTuple != null)
                            {
                                upperTuple.Item2.Add(folderMetaItem);
                            }
                            else
                            {
                                hierarchiesMetaItems.Add(folderMetaItem);
                            }
                        }

                        upperTuple = folderTuple;
                    }
                }

                MetadataTreeItemType metadataItemType;
                switch (hierarchy.HierarchyOrigin)
                {
                    case HierarchyOrigin.SystemEnabled:
                        metadataItemType = MetadataTreeItemType.SystemEnabledHierarchy;
                        break;

                    case HierarchyOrigin.UserDefined:
                        metadataItemType = MetadataTreeItemType.UserDefinedHierarchy;
                        break;

                    default:
                        metadataItemType = MetadataTreeItemType.ParentChildHierarchy;
                        break;
                }

                IList<MetadataTreeItem> levelMetaItems = GetLevelMetaItems(levelsList, hierarchy, itemPosition);
                MetadataTreeItem hierarchyMetaItem = new MetadataTreeItem
                                                         {
                                                             Type = metadataItemType,
                                                             Caption = hierarchy.Caption,
                                                             Item = hierarchy,
                                                             //Children = levelMetaItems
                                                         };

                MetaTreeHelper.SetMetaItemChildren(hierarchyMetaItem, levelMetaItems);
                if (upperTuple != null)
                {
                    upperTuple.Item2.Add(hierarchyMetaItem);
                }
                else
                {
                    hierarchiesMetaItems.Add(hierarchyMetaItem);
                }


                if (itemPosition.HierarchyIndex + 1 >= hierarchiesList.Count)
                {
                    break;
                }

                itemPosition.HierarchyIndex = itemPosition.HierarchyIndex + 1;
                hierarchy = hierarchiesList[itemPosition.HierarchyIndex];
            }

            foreach (var metaItemTuple in hierarchyFolders.Values)
            {
                MetadataTreeItem metaItem = metaItemTuple.Item1;
                MetaTreeHelper.SetMetaItemChildren(metaItem, metaItemTuple.Item2);
            }

            return hierarchiesMetaItems;
        }

        private static IList<MetadataTreeItem> GetLevelMetaItems(IList<Level> levelsList, Hierarchy hierarchy, HierarchyItemPosition itemPosition)
        {
            IList<MetadataTreeItem> levelMetaItems = new List<MetadataTreeItem>();
            if (levelsList == null || levelsList.Count == 0)
            {
                return levelMetaItems;
            }

            Level level = levelsList[itemPosition.LevelIndex];
            while (level.HierarchyUniqueName != hierarchy.UniqueName)
            {
                itemPosition.LevelIndex = itemPosition.LevelIndex + 1;
                level = levelsList[itemPosition.LevelIndex];
            }

            while (level.HierarchyUniqueName == hierarchy.UniqueName)
            {
                MetadataTreeItemType itemType;
                switch (level.Depth)
                {
                    case 0:
                    case 1:
                        itemType = MetadataTreeItemType.Level1;
                        break;
                    case 2:
                        itemType = MetadataTreeItemType.Level2;
                        break;
                    case 3:
                        itemType = MetadataTreeItemType.Level3;
                        break;
                    case 4:
                        itemType = MetadataTreeItemType.Level4;
                        break;
                    default:
                        itemType = MetadataTreeItemType.Level5;
                        break;
                }

                MetadataTreeItem levelMetaItem = new MetadataTreeItem
                {
                    Type = itemType,
                    Caption = level.Caption,
                    Item = level
                };
                levelMetaItems.Add(levelMetaItem);
                if (itemPosition.LevelIndex + 1 >= levelsList.Count)
                {
                    break;
                }

                itemPosition.LevelIndex = itemPosition.LevelIndex + 1;
                level = levelsList[itemPosition.LevelIndex];
            }

            return levelMetaItems;
        }

        private static MetadataTreeItem GetMeasureMetadataItem(IEnumerable<Measure> measures, Dimension measureDimension)
        {
            //IList<MetadataTreeItem> folderItems = new List<MetadataTreeItem>();
            IDictionary<string, System.Tuple<MetadataTreeItem, IList<MetadataTreeItem>>> subFolders =
                new Dictionary<string, System.Tuple<MetadataTreeItem, IList<MetadataTreeItem>>>();

            MetadataTreeItem measuresRoot = new MetadataTreeItem
            {
                Type = MetadataTreeItemType.Measure,
                Caption = measureDimension.Caption,
                Item = measureDimension
            };

            System.Tuple<MetadataTreeItem, IList<MetadataTreeItem>> rootTuple =
                new Tuple<MetadataTreeItem, IList<MetadataTreeItem>>(measuresRoot, new List<MetadataTreeItem>());

            foreach (Measure measure in measures)
            {
                if (measure is KpiMeasure)
                {
                    continue;
                }

                System.Tuple<MetadataTreeItem, IList<MetadataTreeItem>> measureGroupTuple = rootTuple;

                // create sub-folder for the measure group
                if (!string.IsNullOrEmpty(measure.MeasureGroupName)) // && createMeasureGroupFolders
                {
                    // get upper tupple if exists
                    if (!subFolders.TryGetValue(measure.MeasureGroupName, out measureGroupTuple))
                    {
                        MetadataTreeItem groupMetaItem = new MetadataTreeItem
                        {
                            Type = MetadataTreeItemType.Group,
                            Caption = measure.MeasureGroupName
                        };

                        measureGroupTuple = new Tuple<MetadataTreeItem, IList<MetadataTreeItem>>(groupMetaItem, new List<MetadataTreeItem>());
                        subFolders.Add(measure.MeasureGroupName, measureGroupTuple);

                        // add sub group sub-folder to root
                        rootTuple.Item2.Add(measureGroupTuple.Item1);
                    }
                }

                System.Tuple<MetadataTreeItem, IList<MetadataTreeItem>> upperTuple = measureGroupTuple;
                if (!string.IsNullOrEmpty(measure.MeasureDisplayFolder))
                {
                    string folderNamePart = measure.MeasureGroupName;
                    string[] folderNames = MetaTreeHelper.ParseFolderPath(measure.MeasureDisplayFolder);

                    for (int i = 0; i < folderNames.Length; i++)
                    {
                        string folderName = folderNames[i];
                        folderNamePart += "\\" + folderName;
                        System.Tuple<MetadataTreeItem, IList<MetadataTreeItem>> folderTuple;
                        if (!subFolders.TryGetValue(folderNamePart, out folderTuple))
                        {
                            MetadataTreeItem folderMetaItem = new MetadataTreeItem
                            {
                                Type = MetadataTreeItemType.Group,
                                Caption = folderName
                            };

                            folderTuple = new Tuple<MetadataTreeItem, IList<MetadataTreeItem>>(folderMetaItem, new List<MetadataTreeItem>());
                            subFolders.Add(folderNamePart, folderTuple);
                            upperTuple.Item2.Add(folderMetaItem);
                        }

                        upperTuple = folderTuple;
                    }
                }

                MetadataTreeItem measureMetaItem = new MetadataTreeItem
                {
                    Type = MetadataTreeItemType.Measure,
                    Caption = measure.Caption,
                    Item = measure
                };

                upperTuple.Item2.Add(measureMetaItem);
            }

            IList<MetadataTreeItem> measureItems = new List<MetadataTreeItem>();
            foreach (MetadataTreeItem item in rootTuple.Item2.
                Where(i => i.Type == MetadataTreeItemType.Group).
                OrderBy(i => i.Caption))
            {
                measureItems.Add(item);
            }

            foreach (MetadataTreeItem item in rootTuple.Item2.
                Where(i => i.Type != MetadataTreeItemType.Group).
                OrderBy(i => i.Caption))
            {
                measureItems.Add(item);
            }

            MetaTreeHelper.SetMetaItemChildren(measuresRoot, measureItems);
            //MetaTreeHelper.SetMetaItemChildren(measuresRoot, metaItems);
            foreach (Tuple<MetadataTreeItem, IList<MetadataTreeItem>> metaItemTuple in subFolders.Values)
            {
                IList<MetadataTreeItem> itemsList = metaItemTuple.Item2;
                IList<MetadataTreeItem> groups = itemsList.
                    Where(i => i.Type == MetadataTreeItemType.Group).
                    OrderBy(i => i.Caption).ToList();
                IList<MetadataTreeItem> singleItems = itemsList.
                    Where(i => i.Type != MetadataTreeItemType.Group).
                    OrderBy(i => i.Caption).ToList();

                IList<MetadataTreeItem> childItems = new List<MetadataTreeItem>();
                for (int i = 0; i < groups.Count; i++)
                {
                    childItems.Add(groups[i]);
                }

                for (int j = 0; j < singleItems.Count; j++)
                {
                    childItems.Add(singleItems[j]);
                }

                MetadataTreeItem metaItem = metaItemTuple.Item1;
                MetaTreeHelper.SetMetaItemChildren(metaItem, childItems);
            }

            return measuresRoot;
        }

        private static MetadataTreeItem GetKpiMetadataItem(IEnumerable<Kpi> kpis, KpiDimension kpiDimension, CubeMetaItemsCache itemsCache)
        {
            //IList<MetadataTreeItem> folderItems = new List<MetadataTreeItem>();
            IDictionary<string, System.Tuple<MetadataTreeItem, IList<MetadataTreeItem>>> subFolders =
                new Dictionary<string, System.Tuple<MetadataTreeItem, IList<MetadataTreeItem>>>();

            IList<Measure> measures = itemsCache.Measures.ToList();
            itemsCache.Measures = measures;

            IList<KpiMeasure> kpiMeasures = new List<KpiMeasure>();
            itemsCache.KpiMeasures = kpiMeasures;

            MetadataTreeItem kpisRoot = new MetadataTreeItem
            {
                Type = MetadataTreeItemType.KpiRoot,
                Caption = kpiDimension.Caption,
                Item = kpiDimension
            };

            System.Tuple<MetadataTreeItem, IList<MetadataTreeItem>> rootTuple =
                new Tuple<MetadataTreeItem, IList<MetadataTreeItem>>(kpisRoot, new List<MetadataTreeItem>());

            foreach (Kpi kpi in kpis)
            {
                System.Tuple<MetadataTreeItem, IList<MetadataTreeItem>> upperTuple = rootTuple;
                if (!string.IsNullOrEmpty(kpi.KpiDisplayFolder))
                {
                    string folderNamePart = string.Empty; // kpi.MeasureGroupName;
                    string[] folderNames = MetaTreeHelper.ParseFolderPath(kpi.KpiDisplayFolder);

                    for (int i = 0; i < folderNames.Length; i++)
                    {
                        string folderName = folderNames[i];
                        folderNamePart += "\\" + folderName;
                        System.Tuple<MetadataTreeItem, IList<MetadataTreeItem>> folderTuple;
                        if (!subFolders.TryGetValue(folderNamePart, out folderTuple))
                        {
                            MetadataTreeItem folderMetaItem = new MetadataTreeItem
                            {
                                Type = MetadataTreeItemType.Group,
                                Caption = folderName
                            };

                            folderTuple = new Tuple<MetadataTreeItem, IList<MetadataTreeItem>>(folderMetaItem, new List<MetadataTreeItem>());
                            subFolders.Add(folderNamePart, folderTuple);
                            upperTuple.Item2.Add(folderMetaItem);
                        }

                        upperTuple = folderTuple;
                    }
                }

                MetadataTreeItem kpiMetaItem = new MetadataTreeItem
                {
                    Type = MetadataTreeItemType.Kpi,
                    Caption = kpi.Caption,
                    Item = kpi
                };

                if (!string.IsNullOrEmpty(kpi.KpiValue))
                {
                    Measure measure = null;
                    MetadataTreeItemType itemType = MetadataTreeItemType.Measure;
                    string caption = "Value";
                    if (!itemsCache.TryGetMeasure(kpi.KpiValue, out measure))
                    {
                        itemType = MetadataTreeItemType.KpiValue;
                        measure = KpiMeasure.CreateKpiValueMeasure(kpi);
                        measures.Add((KpiMeasure)measure);
                        kpiMeasures.Add((KpiMeasure)measure);
                    }
                    else
                    {
                        caption += " (" + measure.Caption + ")";
                    }

                    kpiMetaItem.AddChild(new MetadataTreeItem() { Caption = caption, Item = measure, Type = itemType });
                }

                if (!string.IsNullOrEmpty(kpi.KpiGoal))
                {
                    Measure measure = null;
                    MetadataTreeItemType itemType = MetadataTreeItemType.Measure;
                    string caption = "Goal";
                    if (!itemsCache.TryGetMeasure(kpi.KpiGoal, out measure))
                    {
                        itemType = MetadataTreeItemType.KpiGoal;
                        measure = KpiMeasure.CreateKpiGoalMeasure(kpi);
                        measures.Add((KpiMeasure)measure);
                        kpiMeasures.Add((KpiMeasure)measure);
                    }
                    else
                    {
                        caption += " (" + measure.Caption + ")";
                    }

                    kpiMetaItem.AddChild(new MetadataTreeItem() { Caption = caption, Item = measure, Type = itemType });
                }

                if (!string.IsNullOrEmpty(kpi.KpiStatus))
                {
                    var measure = KpiMeasure.CreateKpiStatusMeasure(kpi);
                    measures.Add(measure);
                    kpiMeasures.Add((KpiMeasure)measure);
                    kpiMetaItem.AddChild(new MetadataTreeItem() { Caption = "Status", Item = measure, Type = MetadataTreeItemType.KpiStatus });
                }

                if (!string.IsNullOrEmpty(kpi.KpiTrend))
                {
                    var measure = KpiMeasure.CreateKpiTrendMeasure(kpi);
                    measures.Add(measure);
                    kpiMeasures.Add((KpiMeasure)measure);
                    kpiMetaItem.AddChild(new MetadataTreeItem() { Caption = "Trend", Item = measure, Type = MetadataTreeItemType.KpiTrend });
                }

                if (!string.IsNullOrEmpty(kpi.KpiWeight))
                {
                    var measure = KpiMeasure.CreateKpiWeightMeasure(kpi);
                    measures.Add(measure);
                    kpiMeasures.Add((KpiMeasure)measure);
                    kpiMetaItem.AddChild(new MetadataTreeItem() { Caption = "Weight", Item = measure, Type = MetadataTreeItemType.KpiWeight });
                }

                upperTuple.Item2.Add(kpiMetaItem);
            }

            IList<MetadataTreeItem> kpiItems = new List<MetadataTreeItem>();
            foreach (MetadataTreeItem item in rootTuple.Item2.
                Where(i => i.Type == MetadataTreeItemType.Group).
                OrderBy(i => i.Caption))
            {
                kpiItems.Add(item);
            }

            foreach (MetadataTreeItem item in rootTuple.Item2.
                Where(i => i.Type != MetadataTreeItemType.Group).
                OrderBy(i => i.Caption))
            {
                kpiItems.Add(item);
            }

            MetaTreeHelper.SetMetaItemChildren(kpisRoot, kpiItems);
            //MetaTreeHelper.SetMetaItemChildren(measuresRoot, metaItems);
            foreach (Tuple<MetadataTreeItem, IList<MetadataTreeItem>> metaItemTuple in subFolders.Values)
            {
                IList<MetadataTreeItem> itemsList = metaItemTuple.Item2;
                IList<MetadataTreeItem> groups = itemsList.
                    Where(i => i.Type == MetadataTreeItemType.Group).
                    OrderBy(i => i.Caption).ToList();
                IList<MetadataTreeItem> singleItems = itemsList.
                    Where(i => i.Type != MetadataTreeItemType.Group).
                    OrderBy(i => i.Caption).ToList();

                IList<MetadataTreeItem> childItems = new List<MetadataTreeItem>();
                for (int i = 0; i < groups.Count; i++)
                {
                    childItems.Add(groups[i]);
                }

                for (int j = 0; j < singleItems.Count; j++)
                {
                    childItems.Add(singleItems[j]);
                }

                MetadataTreeItem metaItem = metaItemTuple.Item1;
                MetaTreeHelper.SetMetaItemChildren(metaItem, childItems);
            }

            return kpisRoot;
        }

        private static string[] ParseFolderPath(string folderPath)
        {
            string[] folders = folderPath.Split('\\');
            return folders;
        }
    }

    internal class HierarchyItemPosition
    {
        public int HierarchyIndex { get; set; }
        public int LevelIndex { get; set; }
    }
}