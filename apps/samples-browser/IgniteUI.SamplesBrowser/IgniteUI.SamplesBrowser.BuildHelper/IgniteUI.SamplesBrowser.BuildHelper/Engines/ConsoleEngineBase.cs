using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace IgniteUI.SamplesBrowser.BuildHelper.Engines
{
    internal abstract class ConsoleEngineBase
    {
        private string[] m_args;
        protected System.IO.TextReader In = null;
        protected System.IO.TextWriter Out = null;
        protected System.IO.TextWriter Error = null;

        public ConsoleEngineBase()
        {
            //by default, read from/write to standard streams
            this.In = System.Console.In;
            this.Out = System.Console.Out;
            this.Error = System.Console.Error;
        }

        public void Main(string[] args)
        {
            this.m_args = args;

            if (this.ValidateArguments())
            {
                this.Process();
                this.PostProcess();
            }
            else
                this.Error.Write(string.Format(
                    "\n--------------------------------------------------------------\nUsage:\n{0}\n--------------------------------------------------------------\n",
                    this.Usage()));
        }

        public void Main(string[] args,
            System.IO.TextReader In,
            System.IO.TextWriter Out,
            System.IO.TextWriter Error)
        {
            //this version of Main allows alternate streams
            this.In = In;
            this.Out = Out;
            this.Error = Error;
            this.Main(args);
        }

        protected virtual bool ValidateArguments()
        {
            //override this to add custom argument checking
            return true;
        }

        protected virtual string Usage()
        {
            //override this to add custom usage statement 
            return "";
        }

        protected virtual void Process()
        {
            //override this to add custom logic that 
            //executes just before standard in is processed
            return;
        }

        protected virtual void PostProcess()
        {
            //override this to add custom logic that 
            //executes just after standard in is processed
            Console.WriteLine("Processing Complete!");
            Environment.Exit(0);
            return;
        }

        protected string[] Arguments
        {
            get { return this.m_args; }
        }

        protected void WriteError(string error)
        {
            Log.Error(error);
        }

        protected void WriteSuccess(string message)
        {
            Log.Success(message);
        }

        protected void WriteWarning(string message)
        {
            Log.Warning(message);
        }
    }
}

namespace IgniteUI.SamplesBrowser.BuildHelper
{
    internal static class Log
    { 
        public static void Error(string error)
        {
            Console.ForegroundColor = ConsoleColor.Red;
            Console.WriteLine("ERROR " + error);
            Console.ForegroundColor = ConsoleColor.Gray;
        }

        public static void Success(string message)
        {
            Console.ForegroundColor = ConsoleColor.Green;
            Console.WriteLine(message);
            Console.ForegroundColor = ConsoleColor.Gray;
        }

        public static void Warning(string message)
        {
            Console.ForegroundColor = ConsoleColor.DarkYellow;
            Console.WriteLine("WARNING " + message);
            Console.ForegroundColor = ConsoleColor.Gray;
        }
    }
}
