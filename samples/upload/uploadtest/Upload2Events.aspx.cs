using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;
using igFileUploader_prototype;

namespace fileuploadtest
{
    public partial class Upload2Events : System.Web.UI.Page
    {
        //public event StartFileUploadEventHandler FileStarted;

        protected void Page_Load(object sender, EventArgs e)
        {
            //EventHandlerManager.Instance.FileStarted += new StartFileUploadEventHandler(TestFileStarted);
            //RequestProcessor.FileUploadHandlerStarted = TestFileStarted;
            
        }

        protected void TestFileStarted(object sender, EventArgs e) {
            
        }

        protected void TestFileStarted2(object sender, EventArgs e)
        {

        }
    }
}