<%@ Page Language="C#" AutoEventWireup="true" CodeBehind="Upload3Events.aspx.cs" Inherits="fileuploadtest.Upload3Events" EnableSessionState="True" %>

<%@ Register assembly="Infragistics4.Web.jQuery.v13.1, Version=13.1.20131.1, Culture=neutral, PublicKeyToken=7dd5c3163f2cd0cb" namespace="Infragistics.Web.UI.EditorControls" tagprefix="ig" %>

<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">

<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">
    <title>FileUpload Test</title>     
	
	<link id="lnkThemeCSS" href="/ig_ui13.1/css/themes/infragistics/infragistics.theme.css"     rel="stylesheet" type="text/css" />
    <link type="text/css"  href="/ig_ui13.1/css/structure/modules/infragistics.ui.shared.css"      rel="stylesheet" />
    <link type="text/css"  href="/ig_ui13.1/css/structure/modules/infragistics.ui.upload.css"   rel="stylesheet" />
    
    
    
    <script type="text/javascript" src="http://code.jquery.com/jquery-1.4.4.js"></script>
    <script type="text/javascript" src="http://ajax.googleapis.com/ajax/libs/jqueryui/1.8.7/jquery-ui.js"></script>	
    <script type="text/javascript" src="/ig_ui13.1/js/modules/infragistics.util.js"></script>
    <script type="text/javascript" src="/ig_ui13.1/js/modules/infragistics.ui.shared.js"></script>
    <script type="text/javascript" src="/ig_ui13.1/js/modules/i18n/infragistics.ui.upload-en.js"></script>
    <script type="text/javascript" src="/ig_ui13.1/js/modules/infragistics.ui.upload.js"></script>
    <script type="text/javascript">
	    $(function () {
            $("#fileuploaderMiro").igUpload({
                width: '693px',
                //progressUrl: 'asdfasf',
                mode: 'multiple', //Multiple
                maxSimultaneousFilesUploads: 3,
                hideOnCancel: true, 
                showFileExtensionIcon: true, 
                autostartupload: true
                //fileSelected: function (e) { alert('file selected inside')}
	        });
            $("#fileuploaderMiro").bind("iguploadonerror", 
                                        function (event, args){
                                           alert('errorCode: ' + args.errorCode + ', errorMessage: ' + args.errorMessage + ', errorType: ' + args.errorType);
                                        });
//            $("#fileuploaderMiro").bind('iguploadfileuploading', function (event, ui) {                    
//                }
//            );
            //	        $("#fileuploader").igUpload({
	        //	            sources: ["http://medias.jilion.com/sublimevideo/dartmoor.mov",
	        //						"http://medias.jilion.com/sublimevideo/dartmoor.mp4",
	        //						"http://medias.jilion.com/sublimevideo/dartmoor.webm",
	        //						"http://medias.jilion.com/sublimevideo/dartmoor.ogv"
	        //				],
	        //	            width: '480',
	        //	            height: '220',
	        //	            fullscreen: true,
	        //	            browserControls: true
	        //	        });
	        //$('#main').draggable();
            $("#fileuploaderMiro").igUpload('option', 'showSummaryProgress', true);
            $("#fileuploaderMiro").igUpload('option', 'showFileExtensionIcon', true);

            //$("#fileuploaderMiro").igUpload('option', 'progressUrl', 'asdfasdf');
            //$("#fileuploaderMiro").igUpload('option', 'progressBarHeight', '200px');
             	        
            $("#lstThemes").change(function () {
                updateTheme();
            });

            function updateTheme() {
                $("#lnkThemeCSS").attr("href", $("#lstThemes").val());
            };
            $('#progressbar').hide();
            $('#progressbar').igProgressBar({value: 70, animate: true, animateTimeout: 5500});            


            $('#uploadFile1').bind({
                change: function (e) {
                    var files = this.files, 
                        info = '';
                    
                    for(i = 0; i < files.length; i++) {
                        var file = files[i];
                        info += 'name: ' + file.name + ', size: ' + file.size + ', type: ' + file.type + '\n'; 
                    }
                    // name, size, type
                    alert(info)
                }
            })
           
	    });

        function Client_FileUploaded () {
            //alert('uploaded')
            setTimeout(function () {CallServer(null, null)}, 1000);
        }

        function ReceiveServerData(data) {
            //alert(data)
        }

        function OnFileUploaded (e, args) {
            alert($('#<%=IGUpload.ClientID %>_summpbar').length);
            $('#<%=IGUpload.ClientID %>_summpbar').hide()
        }
	</script>

    <style type="text/css">
        /*input['type=file']:hover{display:none}*/        
   </style>
</head>
<body>
    <form id="form1" runat="server">
        <div>
            <div id="main" style="margin: 50px;">
                <ig:WebUpload Mode="Multiple" AutoStartUpload="true" OnUploadFinishing="IGUpload_UploadFinishing" OnUploadFinished="IGUpload_UploadFinished" ID="IGUpload" runat="server">
                    <ClientEvents FileUploaded="Client_FileUploaded" />
                </ig:WebUpload>
            </div>    
        </div>    

        <div style="margin:20px;">
                <asp:Button ID="btnTest" runat="server" Text="Test"/>
            </div>
        
        <div style="border: solid 1px green;">
            <%--<ig:WebUpload ID="uploader1" Mode="Multiple" runat="server" ClientEvents-FileUploaded="OnFileUploaded">

            </ig:WebUpload>--%>
        </div>


        <div id="status"></div>
            <asp:DropDownList ID="ddlTest" runat="server"></asp:DropDownList>
            <asp:EntityDataSource ID="entityDS" runat="server"></asp:EntityDataSource>
            <div id="container">
            <div id="progressbar"></div>
        </div>
    
    </form>

</body>
</html>
