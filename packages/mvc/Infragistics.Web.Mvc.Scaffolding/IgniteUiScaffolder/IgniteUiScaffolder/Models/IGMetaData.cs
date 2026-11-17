using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace IgniteUiScaffolder.Models
{
    using System.Web.Helpers;

    using Newtonsoft.Json;

    public class IGMetaData
    {}

    public class Script
    {
        public object url { get; set; }
        public bool lazyLoad { get; set; }
        public string id { get; set; }
    }

    public class Bootstrap : BaseTheme
    {
        public string displayName { get; set; }
        public List<string> stylesheets { get; set; }
        public string imgPath { get; set; }
        public bool bootstrapCompatible { get; set; }
        public bool isDefault { get; set; }
    }

    public class Flatly : BaseTheme
    {
        public string displayName { get; set; }
        public List<string> stylesheets { get; set; }
        public string imgPath { get; set; }
        public bool bootstrapCompatible { get; set; }
        public bool isDefault { get; set; }
    }

    public class Infragistics : BaseTheme
    {
        public string displayName { get; set; }
        public List<string> stylesheets { get; set; }
        public string imgPath { get; set; }
        public bool bootstrapCompatible { get; set; }
        public bool isDefault { get; set; }
    }

    public class Infragistics2012 : BaseTheme
    {
        public string displayName { get; set; }
        public List<string> stylesheets { get; set; }
        public string imgPath { get; set; }
        public bool bootstrapCompatible { get; set; }
        public bool isDefault { get; set; }
    }

    public class Ios : BaseTheme
    {
        public string displayName { get; set; }
        public List<string> stylesheets { get; set; }
        public string imgPath { get; set; }
        public bool bootstrapCompatible { get; set; }
        public bool isDefault { get; set; }
    }

    public class Metro : BaseTheme
    {
        public string displayName { get; set; }
        public List<string> stylesheets { get; set; }
        public string imgPath { get; set; }
        public bool bootstrapCompatible { get; set; }
        public bool isDefault { get; set; }
    }

    public class Superhero : BaseTheme
    {
        public string displayName { get; set; }
        public List<string> stylesheets { get; set; }
        public string imgPath { get; set; }
        public bool bootstrapCompatible { get; set; }
        public bool isDefault { get; set; }
    }

    public class Yeti : BaseTheme
    {
        public string displayName { get; set; }
        public List<string> stylesheets { get; set; }
        public string imgPath { get; set; }
        public bool bootstrapCompatible { get; set; }
        public bool isDefault { get; set; }
    }
    public class BaseTheme
    {
        [JsonProperty("displayName")]
        public string DisplayName { get; set; }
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

    public class igGrid
    {
        public string id { get; set; }
        public string category { get; set; }
        public bool dataBoundable { get; set; }
    }

    public class igHierarchicalGrid
    {
        public string id { get; set; }
        public bool dataBoundable { get; set; }
        public string category { get; set; }
    }

    public class igDataChart
    {
        public string id { get; set; }
        public List<string> dependsOn { get; set; }
        public bool dataBoundable { get; set; }
        public string category { get; set; }
    }

    public class igTree
    {
        public string id { get; set; }
        public bool dataBoundable { get; set; }
        public string dragDropIcon { get; set; }
        public string category { get; set; }
    }

    public class Components
    {
        public igGrid grid { get; set; }
        public igHierarchicalGrid hierarchicalGrid { get; set; }
        public igDataChart dataChart { get; set; }
        public igTree tree { get; set; }
    }

    public class RootObject
    {
        public List<Script> scripts { get; set; }
        public List<string> stylesheets { get; set; }
        public Themes themes { get; set; }
        public Components components { get; set; }
    }
}
