using System.Collections.Generic;
using System.Linq;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Entities
{
    public class NavItemGroup
    {
        private List<NavItem> _navItems;
        private List<NavItemGroup> _navItemGroups;
        public string Text { get; private set; }
        public string Class { get; private set; }
        public IEnumerable<NavItem> NavItems { get { return _navItems.AsEnumerable(); } }
        public IEnumerable<NavItemGroup> Groups { get { return _navItemGroups.AsEnumerable(); } }

        public NavItemGroup(string text)
        {
            this._navItems = new List<NavItem>();
            this._navItemGroups = new List<NavItemGroup>();
            this.Text = text;
        }

        public NavItemGroup(string text, string className)
        {
            this._navItems = new List<NavItem>();
            this._navItemGroups = new List<NavItemGroup>();
            this.Text = text;
            this.Class = className;
        }

        public void AddNavItem(NavItem navItem)
        {
            this._navItems.Add(navItem);
        }

        public void AddNavGroup(NavItemGroup childNavGroup)
        {
            this._navItemGroups.Add(childNavGroup);
        }        
    }
}