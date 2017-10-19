using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Linq;
using System.Runtime.InteropServices;
using System.Text;

namespace IgniteUI.SamplesBrowser.BuildHelper
{
    class IISExpressHelper
    {
        internal class NativeMethods
        {
            // Methods
            [DllImport("user32.dll", SetLastError = true)]
            internal static extern IntPtr GetTopWindow(IntPtr hWnd);
            [DllImport("user32.dll", SetLastError = true)]
            internal static extern IntPtr GetWindow(IntPtr hWnd, uint uCmd);
            [DllImport("user32.dll", SetLastError = true)]
            internal static extern uint GetWindowThreadProcessId(IntPtr hwnd, out uint lpdwProcessId);
            [DllImport("user32.dll", SetLastError = true)]
            internal static extern bool PostMessage(HandleRef hWnd, uint Msg, IntPtr wParam, IntPtr lParam);
        }

        public static void SendStopMessageToProcess(int PID)
        {
            try
            {
                for (IntPtr ptr = NativeMethods.GetTopWindow(IntPtr.Zero); ptr != IntPtr.Zero; ptr = NativeMethods.GetWindow(ptr, 2))
                {
                    uint num;
                    NativeMethods.GetWindowThreadProcessId(ptr, out num);
                    if (PID == num)
                    {
                        HandleRef hWnd = new HandleRef(null, ptr);
                        NativeMethods.PostMessage(hWnd, 0x12, IntPtr.Zero, IntPtr.Zero);
                        return;
                    }
                }
            }
            catch (ArgumentException)
            {
            }
        }

        const string IIS_EXPRESS = @"C:\Program Files\IIS Express\iisexpress.exe";
        //const string CONFIG = "config";
        //const string SITE = "site";
        //const string APP_POOL = "apppool";
        const string PATH = "path";
        const string PORT = "port";

        Process process;

        //IISExpressHelper(string config, string site, string apppool)
        IISExpressHelper(string path, int port)
        {
            //Config = config;
            //Site = site;
            //AppPool = apppool;
            Path = path;
            Port = port;


            StringBuilder arguments = new StringBuilder();
            //if (!string.IsNullOrEmpty(Config))
            //    arguments.AppendFormat("/{0}:{1} ", CONFIG, Config);

            //if (!string.IsNullOrEmpty(Site))
            //    arguments.AppendFormat("/{0}:{1} ", SITE, Site);

            //if (!string.IsNullOrEmpty(AppPool))
            //    arguments.AppendFormat("/{0}:{1} ", APP_POOL, AppPool);

            arguments.AppendFormat("/\"{0}:{1}\" ", PATH, Path);
            arguments.AppendFormat("/\"{0}:{1}\" ", PORT, Port);

            process = Process.Start(new ProcessStartInfo()
            {
                FileName = IIS_EXPRESS,
                Arguments = arguments.ToString(),
                RedirectStandardOutput = true,
                UseShellExecute = false
            });
        }

        //public string Config { get; protected set; }
        //public string Site { get; protected set; }
        //public string AppPool { get; protected set; }
        public string Path { get; protected set; }
        public int Port { get; protected set; }

        //public static IISExpressHelper Start(string config, string site, string apppool)
        public static IISExpressHelper Start(string path, int port)
        {
            //return new IISExpressHelper(config, site, apppool);
            return new IISExpressHelper(path, port);
        }

        public void Stop()
        {
            SendStopMessageToProcess(process.Id);
            process.Close();
        }
    }
}
