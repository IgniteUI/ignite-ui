using Infragistics.ScriptCombiner.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace Infragistics.ScriptCombiner.Controllers
{
    public class FileListController : ApiController
    {
        // GET api/<controller>
        public FileListResult Get(string userValue)
        {
            // "mobile" is flag from client, which was set when explicit postback was triggered after click/toggle the "mobile/desktop" button
            if (!string.IsNullOrEmpty(userValue) && !userValue.StartsWith("mobile"))
            {
                var model = new ScriptCombinerModel();
                // format: "mobile:X:Y", where X can be "r" or "t" (release/trial), and Y is version
                string[] fields = userValue.Split(':');
                model.UserVersion = fields[2];
                model.IsUserValid = fields[1].Equals("r");
                model.IsTrial = !model.IsUserValid;
                model.UserValue = userValue;

                model.InitModel(null);

                var scripts = new List<string>();
                var css = new List<string>();
                var widgets = ModelUtils.BuildOrderedWidgets(model.UserWidgets);
                foreach (var w in widgets)
                {
                    if (model.Locale !="en" && w.Locale != null)
                    {
                        scripts.AddRange(w.Locale.Where(s => !scripts.Contains(s)));
                    }
                    if (w.Scripts != null)
                    {
                        scripts.AddRange(w.Scripts.Where(s => !scripts.Contains(s)));
                    }
                    if (w.Css != null)
                    {
                        css.AddRange(w.Css.Where(s => !css.Contains(s)));
                    }
                }

                if (css.Count > 0 && !string.IsNullOrEmpty(model.Theme) && model.Theme != "none")
                {
                    css.Insert(0, "$path$" + "/themes/" + model.Theme + "/infragistics.theme.css");
                }

                return new FileListResult()
                {
                    Scripts = scripts,
                    Css = css,
                };
            }
            return null;
        }

        public FileListResult Get(string version, string userValue)
        {
            return this.Get(userValue);
        }
    }

    public class FileListResult
    {
        public IEnumerable<string> Scripts { get; set; }
        public IEnumerable<string> Css { get; set; }
    }
}