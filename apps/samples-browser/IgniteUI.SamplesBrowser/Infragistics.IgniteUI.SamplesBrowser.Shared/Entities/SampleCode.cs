using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Util;
using System.Collections.Specialized;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Entities
{
    public class SampleCode
    {
        private string _htmlId;

        public string SamplePathID;
        public string ControlPathID;

        /// <summary>
        /// True for an HTML sample that is not excluded in its metadata: the code viewer shows "Show in jsFiddle", which
        /// opens ~/{control}/{sample}/jsfiddle (HomeController.JsFiddle).
        /// </summary>
        public bool CanOpenInJsFiddle { get; set; }

        public bool HasRunningSampleBody { get { return !string.IsNullOrEmpty(RunningSampleBody); } }
        public bool HasRunningSampleHead { get { return !string.IsNullOrEmpty(RunningSampleHead); } }
        public bool HasFullHtml { get { return !string.IsNullOrEmpty(FullHtml); } }
        public bool HasHtml { get { return !string.IsNullOrEmpty(Html); } }
        public bool HasJavaScript { get { return !string.IsNullOrEmpty(JavaScript); } }
        public bool HasCss { get { return !string.IsNullOrEmpty(Css); } }
        public bool HasData { get { return !string.IsNullOrEmpty(Data); } }
        public bool HasModel { get { return !string.IsNullOrEmpty(Model); } }
        public bool HasView { get { return !string.IsNullOrEmpty(View); } }
        public bool HasTypeScript { get { return !string.IsNullOrEmpty(TypeScript); } }
        public bool HasAngular { get { return !string.IsNullOrEmpty(Angular); } }
        public bool HasReact { get { return !string.IsNullOrEmpty(React); } }
        public bool HasController { get { return !string.IsNullOrEmpty(Controller); } }
        public bool HasAspNetMvcCode { get { return this.HasView || this.HasModel || this.HasController; } }
        public bool HasSeparatedSampleCode
        {
            get
            {
                return this.HasHtml || this.HasJavaScript || this.HasCss;
            }
        }
        public string RunningSampleBody { get; set; }
        public string RunningSampleHead { get; set; }
        public string FullHtml { get; set; }
        public string Html { get; set; }
        public string JavaScript { get; set; }
        public string Css { get; set; }
        public string Data { get; set; }
        public string Model { get; set; }
        public string View { get; set; }
        public string TypeScript { get; set; }
        public string Angular { get; set; }
        public string AngularModule { get; set; }
        public string React { get; set; }
        public string Controller { get; set; }
        public string ThemeDirectory { get; set; }
        public string RunningSampleID
        {
            get
            {
                if (string.IsNullOrEmpty(_htmlId))
                    _htmlId = string.Join("-", new string[] { this.ControlPathID, this.SamplePathID }).CamelCaseHyphens();
                return _htmlId;
            }
        }
        public string HtmlCodeID { get { return this.RunningSampleID + "Html"; } }
        public string CssCodeID { get { return this.RunningSampleID + "Css"; } }
        public string JavaScriptCodeID { get { return this.RunningSampleID + "Js"; } }
        public string FullHtmlCodeID { get { return this.RunningSampleID + "FullHtml"; } }
        public string DataCodeID { get { return this.RunningSampleID + "Data"; } }
        public string ViewCodeID { get { return this.RunningSampleID + "View"; } }
        public string ModelCodeID { get { return this.RunningSampleID + "Model"; } }
        public string ControllerCodeID { get { return this.RunningSampleID + "Ctrlr"; } }
        public string TypeScriptCodeID { get { return this.RunningSampleID + "TypeScript"; } }
        public string AngularCodeID { get { return this.RunningSampleID + "Angular"; } }
        public string AngularModuleCodeID { get { return this.RunningSampleID + "AngularModule"; } }
        public string ReactCodeID { get { return this.RunningSampleID + "React"; } }
        public bool IsFile { get; set; }
        public byte[] File { get; set; }
        public NameValueCollection FileResponseHeaders { get; set; }
    }
}