using System;
using System.Collections;
using System.Text;
using System.Collections.Specialized;

namespace Infragistics4.Guidance.Web.Start
{
    // borrowed this so not all is applicable
    public sealed class CommandLine
    {
        // Fields
        private string[] _arguments;
        private IDictionary _options;
        private bool _showHelp;

        // Methods
        public CommandLine(string[] args)
        {
            ArrayList list = new ArrayList();
            for (int i = 0; i < args.Length; i++)
            {
                char ch = args[i][0];
                if ((ch != '/') && (ch != '-'))
                {
                    list.Add(args[i]);
                }
                else
                {
                    int index = args[i].IndexOf(':');
                    if (index == -1)
                    {
                        string strA = args[i].Substring(1);
                        if ((string.Compare(strA, "help", StringComparison.OrdinalIgnoreCase) == 0) || strA.Equals("?"))
                        {
                            this._showHelp = true;
                        }
                        else
                        {
                            this.Options[strA] = string.Empty;
                        }
                    }
                    else
                    {
                        this.Options[args[i].Substring(1, index - 1)] = args[i].Substring(index + 1);
                    }
                }
            }
            this._arguments = (string[])list.ToArray(typeof(string));
        }

        // Properties
        public string[] Arguments
        {
            get
            {
                return this._arguments;
            }
        }

        public IDictionary Options
        {
            get
            {
                if (this._options == null)
                {
                    this._options = new HybridDictionary(true);
                }
                return this._options;
            }
        }

        public bool ShowHelp
        {
            get
            {
                return this._showHelp;
            }
        }
    }

}
