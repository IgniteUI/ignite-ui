using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace IgniteUI.SamplesBrowser.BuildHelper.Engines
{
    internal class DefaultEngine: ConsoleEngineBase
    {
        protected string Culture = BuildHelperConfig.DefaultCulture;
        protected string ErrorMessage = "";

        protected override bool ValidateArguments()
        {
            return false;
        }
        protected string EnsurePathStructure(string stringVal)
        {
            return stringVal.EndsWith("\\") ? stringVal : stringVal + "\\";
        }
        protected override string Usage()
        {
            return string.Format("{0}\n\n"+
                "Parameters are invalid. Use the following parameters: \n" +
                "  -l sourceLocation [culture] \n" +
                "  -d sourceLocation destindationZipRoot templateSourceLocation [culture]",
                "  -f sourceLocation destindationZipRoot [culture]",
                "  -z siteLocation destindationZipLocation zipArchiveName",
                this.ErrorMessage);
        }

    }
}
