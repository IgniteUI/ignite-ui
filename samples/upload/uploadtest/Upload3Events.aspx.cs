using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;
using System.IO;
using Infragistics.Web.UI.EditorControls;
using Infragistics.Documents.Excel;
//using igFileUploader_prototype;

namespace fileuploadtest
{
    public partial class Upload3Events : System.Web.UI.Page, System.Web.UI.ICallbackEventHandler
    {
        string _serializedData = null;


        protected void Page_Load(object sender, EventArgs e)
        {
            string key = "cid1";
            IGUpload.UploadStarting += new EventHandler<UploadStartingEventArgs>(IGUpload_UploadStarting);
			IGUpload.FileUploading += new EventHandler<FileUploadingEventArgs>(IGUpload_FileUploading);
			IGUpload.UploadFinished += new EventHandler<UploadFinishedEventArgs>(IGUpload_UploadFinished);
            String cbReference = Page.ClientScript.GetCallbackEventReference(this, "arg", "ReceiveServerData", "context");
            String callbackScript;
            callbackScript = "function CallServer(arg, context)" + "{ " + cbReference + ";}";
            Page.ClientScript.RegisterClientScriptBlock(this.GetType(), "CallServer", callbackScript, true);
            var session = this.Page.Session;
            if (!IsPostBack)
            {
                SerializedData = null;
            }
        }

        void IGUpload_UploadStarting(object sender, UploadStartingEventArgs e)
        {
			return;
            //string sFileName = e.FileInfo.FileName;
            string fileName = e.FileName;

            MemoryStream ms = e.FileStream as MemoryStream;
            using (FileStream fs = new FileStream(String.Format("C:\\uploads\\{0}", e.FileName), FileMode.Create))
            {
                //this.AsyncWriteFile(ms, fs);
            }
        }

        protected void btnTest_Click(object sender, EventArgs e)
        {
            //fileUpload.FileContent.Close() ;
        }

        public string SerializedData
        {
            get
            {
                return (string)Session["data"];
            }
            set
            {
                Session["data"] = value;
            }
        }


        public void RaiseCallbackEvent(String eventArgument)
        {
        }
        public string GetCallbackResult()
        {
            return SerializedData;
        }

		protected void IGUpload_FileUploading(object sender, FileUploadingEventArgs e)
		{
			byte[] fileChunk = e.FileChunk;
			using (FileStream fs = new FileStream(String.Format("C:\\uploads\\{0}_{1}", e.TemporaryFileName, e.FileName), FileMode.Append))
			{
				fs.Write(fileChunk, 0, fileChunk.Length);
			}
			e.Cancel = true;
		}

        protected void IGUpload_UploadFinishing(object sender, UploadFinishingEventArgs e)
        {
			return;
			if (e.FileStream == null || !(e.FileStream is MemoryStream)) {
				return;
			}
			MemoryStream ms = e.FileStream as MemoryStream;
            using (FileStream fs = new FileStream(String.Format("C:\\uploads\\{0}", e.FileName), FileMode.Create)) {               
                fs.Write(ms.ToArray(), 0, (int)ms.Length);
            }
            string fileName = e.TemporaryFileName;
            string folderPath = e.FolderPath;            
            string fullFileName = string.Format("{0}{1}", folderPath, fileName);
            if (File.Exists(fullFileName))
            {
                Random r = new Random();
                string destinationPath = String.Format("C:\\test{0}.temp{1}", r.Next(), r.Next());
                File.Move(fullFileName, destinationPath);
                e.Cancel = true;
            }
        }

		protected void IGUpload_UploadFinished(object sender, UploadFinishedEventArgs e)
		{
			using (FileStream fs = System.IO.File.Open(e.FolderPath + "\\" + e.FileName, FileMode.Open))
			{
				Workbook wb = Workbook.Load(fs);
				WorksheetRowCollection rows = wb.Worksheets[0].Rows;
				//WorksheetRow[] arr = rows.ToArray();
				IEnumerable<object> arr = rows.Select(x => x.Cells.Select(c => c.Value));

				System.Web.Script.Serialization.JavaScriptSerializer jss = new System.Web.Script.Serialization.JavaScriptSerializer();
				string serialized = jss.Serialize(arr);
				SerializedData = serialized;
			}
		}

        protected void OnFileFinished(object sender, UploadFinishedEventArgs e)
        {
            UploadStatus mode = e.FileStatus;
        }
    }
}