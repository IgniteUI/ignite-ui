using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace IgniteUiScaffolder.Models
{
    public class IGMeta
    {}
    public class Script
    {
        public object url { get; set; }
        public bool lazyLoad { get; set; }
        public string id { get; set; }
    }

    public class Bootstrap
    {
        public string displayName { get; set; }
        public List<string> stylesheets { get; set; }
        public string imgPath { get; set; }
        public bool bootstrapCompatible { get; set; }
        public bool isDefault { get; set; }
    }

    public class Flatly
    {
        public string displayName { get; set; }
        public List<string> stylesheets { get; set; }
        public string imgPath { get; set; }
        public bool bootstrapCompatible { get; set; }
        public bool isDefault { get; set; }
    }

    public class Infragistics
    {
        public string displayName { get; set; }
        public List<string> stylesheets { get; set; }
        public string imgPath { get; set; }
        public bool bootstrapCompatible { get; set; }
        public bool isDefault { get; set; }
    }

    public class Infragistics2012
    {
        public string displayName { get; set; }
        public List<string> stylesheets { get; set; }
        public string imgPath { get; set; }
        public bool bootstrapCompatible { get; set; }
        public bool isDefault { get; set; }
    }

    public class Ios
    {
        public string displayName { get; set; }
        public List<string> stylesheets { get; set; }
        public string imgPath { get; set; }
        public bool bootstrapCompatible { get; set; }
        public bool isDefault { get; set; }
    }

    public class Metro
    {
        public string displayName { get; set; }
        public List<string> stylesheets { get; set; }
        public string imgPath { get; set; }
        public bool bootstrapCompatible { get; set; }
        public bool isDefault { get; set; }
    }

    public class Superhero
    {
        public string displayName { get; set; }
        public List<string> stylesheets { get; set; }
        public string imgPath { get; set; }
        public bool bootstrapCompatible { get; set; }
        public bool isDefault { get; set; }
    }

    public class Yeti
    {
        public string displayName { get; set; }
        public List<string> stylesheets { get; set; }
        public string imgPath { get; set; }
        public bool bootstrapCompatible { get; set; }
        public bool isDefault { get; set; }
    }

    public class Themes
    {
        public Bootstrap bootstrap { get; set; }
        public Flatly flatly { get; set; }
        public Infragistics infragistics { get; set; }
        public Infragistics2012 infragistics2012 { get; set; }
        public Ios ios { get; set; }
        public Metro metro { get; set; }
        public Superhero superhero { get; set; }
        public Yeti yeti { get; set; }
    }

    public class Grid
    {
        public string id { get; set; }
        public string category { get; set; }
        public bool dataBoundable { get; set; }
    }

    public class HierarchicalGrid
    {
        public string id { get; set; }
        public bool dataBoundable { get; set; }
        public string category { get; set; }
    }

    public class DataChart
    {
        public string id { get; set; }
        public List<string> dependsOn { get; set; }
        public bool dataBoundable { get; set; }
        public string category { get; set; }
    }

    public class Tree
    {
        public string id { get; set; }
        public bool dataBoundable { get; set; }
        public string dragDropIcon { get; set; }
        public string category { get; set; }
    }

    public class Components
    {
        public Grid grid { get; set; }
        public HierarchicalGrid hierarchicalGrid { get; set; }
        public DataChart dataChart { get; set; }
        public Tree tree { get; set; }
    }

    public class RootObject
    {
        public List<Script> scripts { get; set; }
        public List<string> stylesheets { get; set; }
        public Themes themes { get; set; }
        public Components components { get; set; }
    }
}
