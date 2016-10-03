using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;
using System.IO;
using igFileUploader_prototype;

namespace fileuploadtest
{
    public partial class Upload1Events : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {
            string key = "cid1";
            UploadProgressManager upm = UploadProgressManager.Instance;

            upm.AddStartingUploadEventHandler(key, this.OnFileStarting);
            upm.AddFinishingUploadEventHandler(key, this.OnFileFinishing);
            upm.AddFinishedUploadEventHandler(key, this.OnFileFinished);
            upm.AddCancelledUploadEventHandler(key, this.OnFileCancelled);
            upm.AddFileUploadOverwritingEventHandler(key, this.OnFileOverwriting);            
        }

        protected void btnTest_Click(object sender, EventArgs e)
        { }

        protected void OnFileStarting(object sender, FileUploadStartingEventArgs e)
        {
            //string sFileName = e.FileInfo.FileName;
            string fileName = e.FileName;
            throw new Exception();
        }

        protected void OnFileCancelled(object sender, FileUploadCancelledEventArgs e)
        { 

        }

        protected void OnFileOverwriting(object sender, FileUploadOverwritingEventArgs e)
        {
            e.Cancel = true;
        }

        protected void OnFileFinishing(object sender, FileUploadFinishingEventArgs e)
        {
            return;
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

        protected void OnFileFinished(object sender, FileUploadFinishedEventArgs e)
        {
            FileUploadStatus mode = e.FileStatus;
        }
    }
}