#region using
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
#endregion

namespace Infragistics.ScriptCombiner.Models
{
	// static utility/help methods related to changing properies of ScriptCombinerModel
	internal class ModelUtils
	{
		#region InitGroupsMap
		internal static bool InitGroupsMap(string loader, ScriptCombinerModel model, Dictionary<string, string> groupsMap)
		{
			model.Groups = new Dictionary<string, Dictionary<string, Widget>>();
			int iLen = ScriptCombinerModel.GROUPS_CONTAINER.Length;
			int iStart = loader.IndexOf(ScriptCombinerModel.GROUPS_CONTAINER) + iLen;
			if (iStart < iLen || loader.IndexOf('=', iStart) - iStart > 4)
				return false;
			iStart = loader.IndexOf('{', iStart) + 1;
			int iEnd = loader.IndexOf("};", iStart);
			if (iStart < iLen || iEnd - iStart < 20)
				return false;
			string[] items = loader.Substring(iStart, iEnd - iStart).Replace('"', '\'').Replace("\t", "").Replace("\n", "").Replace("\r", "").Split(',');
			iLen = items.Length;
			int i = -1;
			while (++i < iLen)
			{
				iStart = items[i].IndexOf("Group:");
				if (iStart < 1)
					continue;
				string key = items[i].Substring(0, iStart + 5).Trim();
				iStart = items[i].IndexOf('\'', iStart + 6);
				if (iStart < 8)
					continue;
				iEnd = items[i].IndexOf('\'', iStart + 2);
				if (iEnd > iStart)
				{
					string value = items[i].Substring(iStart + 1, iEnd - iStart - 1);
					groupsMap.Add(key, value);
					model.Groups.Add(value, new Dictionary<string, Widget>());
					model.LastGroupName = value;
				}
			}
			return true;
		}
		#endregion

		#region GetGroup
		internal static string GetGroup(string item, Dictionary<string, string> groupsMap)
		{
			int iStart = item.IndexOf("group:");
			if (iStart > 1)
				iStart = item.IndexOf(ScriptCombinerModel.GROUPS_CONTAINER + ".", iStart + 6);
			if (iStart < 6)
				return null;
			iStart += ScriptCombinerModel.GROUPS_CONTAINER.Length + 1;
			int iEnd = iStart;
			while (++iEnd < item.Length)
			{
				if (!char.IsLetter(item[iEnd]))
				{
					item = item.Substring(iStart, iEnd - iStart);
					if (groupsMap.ContainsKey(item))
						return groupsMap[item];
				}
			}
			return null;
		}
		#endregion

		#region FillWidgetPropsForUser
		internal static void FillWidgetPropsForUser(Widget widget, string item, Dictionary<string, Widget> userWidgets)
		{
			if (widget.Checked)
				userWidgets.Add(widget.Name, widget);
			widget.Css = Utils.GetListProp(item, "css:");
			widget.Scripts = Utils.GetListProp(item, "scripts:");
			widget.Locale = Utils.GetListProp(item, "regional".Equals(widget.Name) ? "regional:" : "locale:");
			// priority defined in dv widgets is wrong and messes order of files: do not use it
			//widget.Priority = item.IndexOf("priority: true") > 0 || item.IndexOf("priority:true") > 0;
		}
		#endregion

		#region AddUserDependencies
		internal static void AddUserDependencies(SortedDictionary<string, Widget> widgets, Dictionary<string, Widget> userWidgets)
		{
			Widget widget;
			Dictionary<string, Widget> dependantWidgets = new Dictionary<string, Widget>();
			string prop;
			bool hasWidgets = false;
			// find parent widgets
			foreach (KeyValuePair<string, Widget> pair in userWidgets)
			{
				widget = pair.Value;
				prop = widget.Parent;
				if (prop != null && !userWidgets.ContainsKey(prop) && !dependantWidgets.ContainsKey(prop) && widgets.ContainsKey(prop))
				{
					dependantWidgets.Add(prop, widgets[prop]);
					hasWidgets = true;
				}
			}
			// add parent widgets to user
			if (hasWidgets) foreach (string key in dependantWidgets.Keys)
				{
					userWidgets.Add(key, dependantWidgets[key]);
				}
			dependantWidgets.Clear();
			hasWidgets = false;
			// find dependent widgets
			foreach (KeyValuePair<string, Widget> pair in userWidgets)
			{
				widget = pair.Value;
				List<string> dependencies = widget.Dependancies;
				if (dependencies != null) foreach (string key in dependencies)
					{
						if (!userWidgets.ContainsKey(key) && !dependantWidgets.ContainsKey(key) && widgets.ContainsKey(key))
						{
							dependantWidgets.Add(key, widgets[key]);
							hasWidgets = true;
						}
					}
			}
			// add dependent widgets to user
			if (hasWidgets) foreach (string key in dependantWidgets.Keys)
				{
					userWidgets.Add(key, dependantWidgets[key]);
				}
			hasWidgets = false;
			Dictionary<string, Widget> dependantWidgets2 = new Dictionary<string, Widget>();
			// find 2nd level of dependent widgets. Example: igFunnelChart->igSimpleDataChart->igDataSource
			foreach (KeyValuePair<string, Widget> pair in dependantWidgets)
			{
				widget = pair.Value;
				List<string> dependencies = widget.Dependancies;
				if (dependencies != null) foreach (string key in dependencies)
					{
						if (!userWidgets.ContainsKey(key) && !dependantWidgets2.ContainsKey(key) && widgets.ContainsKey(key))
						{
							dependantWidgets2.Add(key, widgets[key]);
							hasWidgets = true;
						}
					}
			}
			// add 2nd level of dependent widgets to user
			if (hasWidgets) foreach (string key in dependantWidgets2.Keys)
				{
					userWidgets.Add(key, dependantWidgets2[key]);
				}
		}
		#endregion

		#region BuildOrderedWidgets, AddOrderedWidget
		internal static List<Widget> BuildOrderedWidgets(Dictionary<string, Widget> userWidgets)
		{
			List<Widget> sortedList = new List<Widget>();
			List<string> addedList = new List<string>();
			foreach (Widget widget in userWidgets.Values)
			{
				AddOrderedWidget(userWidgets, sortedList, addedList, widget);
			}
			return sortedList;
		}
		private static void AddOrderedWidget(Dictionary<string, Widget> userWidgets, List<Widget> sortedList, List<string> addedList, Widget widget)
		{
			if (widget == null)
				return;
			string name = widget.Name;
			if (addedList.Contains(name))
				return;
			if (widget.Dependancies != null) foreach (string dependency in widget.Dependancies)
				{
					if (!addedList.Contains(dependency) && userWidgets.Keys.Contains(dependency))
					{
						AddOrderedWidget(userWidgets, sortedList, addedList, userWidgets[dependency]);
					}
				}
			addedList.Add(name);
			sortedList.Add(widget);
		}
		#endregion

		#region InitDescriptions
		internal static bool InitDescriptions(string loader, Dictionary<string, string> descriptions)
		{

			int iLen = ScriptCombinerModel.DESCRIPTIONS_CONTAINER.Length;
			int iStart = loader.IndexOf(ScriptCombinerModel.DESCRIPTIONS_CONTAINER) + iLen;
			if (iStart < iLen || loader.IndexOf('=', iStart) - iStart > 4)
				return false;
			iStart = loader.IndexOf('{', iStart) + 1;
			int iEnd = loader.IndexOf("};", iStart);
			if (iStart < iLen || iEnd - iStart < 20)
				return false;
			string[] items = loader.Substring(iStart, iEnd - iStart).Replace('"', '\'').Replace("\t", "").Replace("\n", "").Replace("\r", "").Split(new[] { "\'," }, StringSplitOptions.None);
			iLen = items.Length;
			int i = -1;
			while (++i < iLen)
			{
				iStart = items[i].IndexOf("Description:");
				if (iStart < 1)
					continue;
				string key = items[i].Substring(0, iStart + 11).Trim();
				iStart = items[i].IndexOf('\'', iStart + 12);
				if (iStart < 8)
					continue;
				iEnd = items[i].Length;
				if (items[i].Last() == '\'')
				{
					iEnd = items[i].Length - 1;
				}
				if (iEnd > iStart)
				{
					string value = items[i].Substring(iStart + 1, iEnd - iStart - 1);
					descriptions.Add(key, value);
				}
			}
			return true;
		}
		#endregion //InitDescriptions

		#region GetDescription
		internal static string GetDescription(string item, Dictionary<string, string> descriptions)
		{
			int descStart;
			descStart = item.IndexOf("description:");
			if (descStart > 1)
				descStart = item.IndexOf(ScriptCombinerModel.DESCRIPTIONS_CONTAINER + ".", descStart + 11);
			if (descStart < 12)
				return "";
			descStart += ScriptCombinerModel.DESCRIPTIONS_CONTAINER.Length + 1;
			int descEnd = descStart;
			while (++descEnd < item.Length)
			{
				if (!char.IsLetter(item[descEnd]))
				{
					item = item.Substring(descStart, descEnd - descStart);
					if (descriptions.ContainsKey(item))
						return descriptions[item];
				}
			}
			return "";
		}
		#endregion //GetDescription
	}
}
