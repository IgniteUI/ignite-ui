using IgniteUI.SamplesBrowser.BuildHelper.Engines;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace IgniteUI.SamplesBrowser.BuildHelper
{
    internal class Program
    {        
        static void Main(string[] args)
        {
            //Example for localization
            //args = new string[] { "-l", @"c:\test", "ja" };
            //args = new string[] { "-l", @"c:\test" };
            //args = new string[] { "-l", @"c:\test", "en"};

            //Example for moving demos
            //args = new string[] { "-d", @"c:\test", @"c:\test-output", @"c:\test-templates" };
            //args = new string[] { "-d", @"c:\test", @"c:\test-output-ja", @"c:\test-templates", "ja" };


            //Example for creating files for JSFiddle GitHubApi
            //args = new string[] { "-f", @"C:\Work\NetAdvantage\DEV\jQuery\2014.1\Samples\IgniteUI.SamplesBrowser\IgniteUI.SamplesBrowser", @"C:\Users\okerchentseva\fiddleSamples" };
            //args = new string[] { "-f", @"c:\test", @"c:\test-output" };
            //args = new string[] { "-f", @"c:\test", @"C:\Users\okerchentseva\fiddleSamples" };
            //args = new string[] { "-f", @"c:\test", @"c:\test-output", "ja"  };

            var engine = StartEngine(args);

            engine.Main(args);
        }

        private static ConsoleEngineBase StartEngine(string[] args)
        {
            ConsoleEngineBase engine;

            if (args.Count() < 1)
            {
                return new DefaultEngine();
            }

            switch (args[0])
            {
                case "-l":
                    engine = new LocalizationEngine();
                    break;
                case "-d":
                    engine = new DemoCopyingEngine();
                    break;
                case "-f":
                    engine = new JsFiddleParseEngine();
                    break;
                case "-z":
                    engine = new DemosZipDownloadEngine();
                    break;
                default:
                    engine = new DefaultEngine();
                    break;
            }

            return engine;
        }
    }
}
