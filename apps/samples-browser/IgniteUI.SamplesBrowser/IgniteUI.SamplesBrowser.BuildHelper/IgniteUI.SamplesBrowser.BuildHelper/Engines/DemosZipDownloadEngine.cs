using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net;
using System.Text;
using System.Web;

namespace IgniteUI.SamplesBrowser.BuildHelper.Engines
{
    class DemosZipDownloadEngine : DefaultEngine
    {
        private class WebDownload : WebClient
        {
            /// <summary>
            /// Time in milliseconds
            /// </summary>
            public int Timeout { get; set; }

            public WebDownload() : this(8*6000) { }

            public WebDownload(int timeout)
            {
                this.Timeout = timeout;
            }

            protected override WebRequest GetWebRequest(Uri address)
            {
                var request = base.GetWebRequest(address);
                if (request != null)
                {
                    //request.Timeout = this.Timeout;
                    request.Timeout = 10000000;
                    request.Method = "POST";
                    request.ContentLength = 0;
                }
                return request;
            }
        }

        private string WebsiteRootPath;
        private string DestZipDir;
        private string DestZipName;

        protected override bool ValidateArguments()
        {
            if (string.IsNullOrEmpty(this.Arguments[1])
                && string.IsNullOrEmpty(this.Arguments[2])
                && string.IsNullOrEmpty(this.Arguments[3]))
                return false;

            this.WebsiteRootPath = EnsurePathStructure(this.Arguments[1]);
            this.DestZipDir = EnsurePathStructure(this.Arguments[2]);
            this.DestZipName = this.Arguments[3];

            if (this.Arguments.Count() > 4)
            {
                this.Culture = this.Arguments[4].ToUpper();
                if (this.Culture.ToCharArray().Count() > 2)
                {
                    this.ErrorMessage = "This utility expects a two character culture code. Please check your input parameters";
                    return false;
                }
            }

            return Directory.Exists(this.WebsiteRootPath)
                && Directory.Exists(this.DestZipDir);
        }

        protected override void Process()
        {
            //IISExpressHelper iis1 = IISExpressHelper.Start(
            //    @"C:\Users\Administrator\Documents\IISExpress\config\applicationhost.config",
            //    @"WebSite1(1)",
            //    @"Clr4IntegratedAppPool");

            //IISExpressHelper iis2 = IISExpressHelper.Start(
            //    @"C:\Users\btraikov\Documents\IISExpress\config\applicationhost2.config",
            //    @"Infragistics.IgniteUI.SamplesBrowser",
            //    @"Clr4IntegratedAppPool");
            IISExpressHelper iis1 = IISExpressHelper.Start(
                //@"C:\work\NetAdvantage\DEV\jQuery\2014.1\Samples\IgniteUI.SamplesBrowser\IgniteUI.SamplesBrowser",
                WebsiteRootPath,
                10666);
            try
            {
                using (var download = new WebDownload())
                {
                    download.Encoding = System.Text.Encoding.GetEncoding(65001); //UTF-8

                    string destinationFile = Path.Combine(DestZipDir, DestZipName);

                    download.DownloadFile("http://localhost:10666/aspnet/LocalInstall/GenerateLocalInstallFiles", destinationFile);

                    //download.DownloadFile(@"http://dev.igniteui.local/14-1/aspnet/LocalInstall/GenerateLocalInstallFiles", destinationFile);
                }
            }
            catch (Exception e)
            {
                //throw new Exception("Exception during download! Details: " + ((System.Net.HttpWebResponse)(((System.Net.WebException)e).Response)).StatusDescription, e);
                Console.Write("Exception during download! Details: " + ((System.Net.HttpWebResponse)(((System.Net.WebException)e).Response)).StatusDescription);
            }
            finally
            {
                iis1.Stop();
            }
        }
    }
}
