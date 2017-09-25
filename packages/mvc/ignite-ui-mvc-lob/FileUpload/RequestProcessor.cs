using System;
using System.Collections.Generic;
using System.Text;
using System.Text.RegularExpressions;
using System.IO;
using System.Diagnostics;

#if JQUERY
namespace Infragistics.Web.UI.EditorControls
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Class which manages processing http request - analyze header, analyzing and processing file chunks from http request
    /// </summary>
    public class RequestProcessor : IDisposable
    {
        #region Members
        long _fileLength, _sizeRequestHeader = 0;
        int _currentlyUploadedBytes = 0;

        string _contentType,
                _controlId,
				_key = string.Empty;

        byte[] _buffer,
                EOF,
                BOUNDARY,
                EOH,
                CRLF,
                ENDREQUEST,
                CR;

        bool _isCancelUpload = false,
                _isCustomUpload = false,
                _isInRequestBody = false,
                _isInHeader = false,
                _isInFile = false,
                _isError = false,
                _isFinished = false;

		List<AdditionalDataField> _additionalDataFields = null;
        Encoding _encoding;
        FileWriter _fw = null;
        UploadProgressManager _upm;
        UploadInfo _uploadInfo;

        #endregion

        #region Properties
		internal List<AdditionalDataField> AdditionalDataFields
		{
			get
			{
				return this._additionalDataFields;
			}
		}
        /// <summary>
        /// Set/get flag for error - e.g. set when validating MIME type
        /// </summary>
        internal bool IsError
        {
            get
            {
                return this._isError;
            }
            set
            {
                this._isError = value;
            }
        }
		internal string ServerMessage
		{
			get
			{
				if (this._uploadInfo != null)
				{
					return this._uploadInfo.ServerMessage;
				}
				return string.Empty;
			}
		}
        internal FileError Error {
            get
            {
                if (this._uploadInfo != null) {
                    return this._uploadInfo.Error;
                }
                return FileError.None;
            }
        }
        internal UploadStatus FileUploadStatus
        { 
            get
            {
                UploadStatus status = UploadStatus.NotStarted;
                if (this._uploadInfo != null)
                {
                    status = this._uploadInfo.FileStatus;
                }
                return status;
            }
        }

        /// <summary>
        /// Flag for canceling file upload
        /// </summary>
        internal bool IsCancelUpload
        {
            get
            {
                return this._isCancelUpload;
            }

        }

        /// <summary>
        /// Get status is finished of the file
        /// </summary>
        internal bool IsFinished
        {
            get
            {
                return this._isFinished;
            }
        }

        internal Stream FileStream
        {
            get 
            {
                if (this._fw != null) {
                    return this._fw.FileStream;
                }
                return null;
            }
        }
        #endregion

        #region Internal Methods
        /// <summary>
        /// Process request - get header/body of the request, call fileprocessor to write file, validate by MIME type according to request header
        /// </summary>
        /// <param name="bytes">byte array which should be processed</param>
        /// <param name="count"></param>
        /// <returns></returns>
        internal bool ProcessData(byte[] bytes, int count)
        {
            byte[] input;
            int offset = 0, i = 0;
            bool isToDeleteFile = false;
			Dictionary<string, string> dictHeader = null;
            string fileName = String.Empty;


            //in _buffer we write not saved bytes
            if (this._buffer != null)
            {
                input = new byte[this._buffer.Length + count];
                Buffer.BlockCopy(this._buffer, 0, input, 0, this._buffer.Length);
                Buffer.BlockCopy(bytes, offset, input, this._buffer.Length, count);
            }
            else
            {
                input = new byte[count];
                Buffer.BlockCopy(bytes, offset, input, 0, count);
            }

            int inputLength = input.Length;
            int posBoundary,
                posEOF = FirstIndexOf(input, EOF), posEOH = -1;

            while (i < inputLength)
            {
                if (this._isInRequestBody)
                {
                    int posEndSingleRequest = FirstIndexOf(input, ENDREQUEST, i);

                    if (posEndSingleRequest != -1)
                    {
                        //we found request boundary                    
                        if (posEndSingleRequest >= 0)
                        {
                            //last portion of bytes for the file
                            //save also last CRLF
                            int countToWrite = posEndSingleRequest - i;
                            this.SaveContent(input, i, countToWrite, this._isInFile);
							//if we are not saving to the file we should add last CRLF
							//if (!this._isInFile)
							//	countToWrite += CRLF.Length;
                        }

                        //end of file
                        if (this._isInFile)
                        {
                            if (this._fw.SaveTypeStream == FileSaveType.FileStream)
                            {
                                this._fw.Dispose();
                            } 
                            //fire event for finishing file
                            this._isFinished = true;
                            if (this._uploadInfo != null)
                            {
                                isToDeleteFile = this._upm.SetFinishingFile(this._uploadInfo);
                                this._uploadInfo.FileStatus = UploadStatus.Finished;
                                NotifyChangingUploadInfo();
                            }
                            if (this._fw.SaveTypeStream == FileSaveType.FileStream)
                            {
                                if (isToDeleteFile)
                                {
                                    this._fw.DeleteTemporaryFile();
                                }
                                else
                                {
                                    this._fw.SaveFile();
                                }
                            } else {
                                this._fw.Dispose();
                                //((MemoryStream)this._fw.FileStream).Flush();
                                //((MemoryStream)this._fw.FileStream).Dispose();
                            }
                            this._fw = null;
                        }

                        this._isInRequestBody = false;
                        this._isInHeader = false;
                        this._isInFile = false;

                        this._buffer = null;

                        i = posEndSingleRequest;
                        continue;
                    }
                    else
                    {
                        // not found end of request in this chunk
                        this._buffer = null;
                        // we check for CR index because it could be part request boundary(but we could not have the whole boundary)
                        int posCR = this.LastIndexOf(input, CR, i);

                        if (posCR != -1 && this.CheckArrayContainsArray(input, ENDREQUEST, i) != -1)
                        {
                            // if there is content before CR to be saved
                            if (posCR - i > 0)
                                this.SaveContent(input, i, posCR - i, this._isInFile);

                            // buffer it - we have not saved this part because it could be part of request boundary
                            if (posCR <= inputLength - 1)
                            {
                                this._buffer = new byte[inputLength - posCR];
                                Buffer.BlockCopy(input, posCR, this._buffer, 0, inputLength - posCR);
                            }
                        }
                        else
                        {
                            // we do not need to buffer - we directly save remaining content
                            this.SaveContent(input, i, inputLength - i, this._isInFile);
                        }
                        break;
                    }
                }

                if (this._isInHeader)
                {
                    posEOH = this.FirstIndexOf(input, EOH, i);
                    if (posEOH == -1)
                    {
                        // all part of input from i till end is header so we buffer this and break                        
                        Buffer.BlockCopy(input, i, this._buffer, 0, inputLength);
                        this._isInRequestBody = false;
                        this._isInHeader = true;
                        break;//exit for loop - end of 
                    }
                    else
                    {
                        // we have the whole header - it is also in _buffer so we should continue
                        this._isInHeader = false;
                        this._isInRequestBody = false;
                    }
                }

                posBoundary = this.FirstIndexOf(input, BOUNDARY, i);

                // check for boundary which is delimeter and also could be part of EOF                
                if (posBoundary != -1)
                {
                    if (posBoundary == posEOF)
                    {
                        //this.SaveContent(input, posBoundary, inputLength - posBoundary, false);
                        break;
                        // end of the whole request!!!
                    }

                    posEOH = this.FirstIndexOf(input, EOH, posBoundary);

                    if (posEOH != -1)
                    {
                        // we have the whole header
                        this._isInHeader = false;
                        this._isInRequestBody = true;
                        // analyze header
                        try
                        {
                            dictHeader = this.ParseHeader(input, posBoundary, posEOH + EOH.Length - 1);
                            this._sizeRequestHeader = posEOH + EOH.Length;
                        }
                        catch (Exception ex)
                        {
                            Trace.TraceError("Could not parse header in request processor. Throw exception: {0}", ex.Message);
                        }
						if (dictHeader != null)
						{
							if (dictHeader.ContainsKey("filename") && dictHeader.ContainsKey("Content-Type"))
							{

								fileName = dictHeader["filename"];
								fileName = fileName.Trim(new char[] { '"', '\'' }).Trim();

								try
								{
									fileName = System.IO.Path.GetFileName(fileName);
								}
								catch (System.ArgumentException ex)
								{
									fileName = string.Empty;
									Trace.TraceError("Error processing filename while analyzing request header. Thrown exception: {0}", ex.Message);
								}
								this._contentType = dictHeader["Content-Type"];
								// M.H. 30 May 2014 Fix for bug #172467: Wrong server error is thrown when there is no valid upload path under IE 8/9
								if (!this.StartFile(fileName))
								{
									this.IsError = true;
									break;
								}
								//this._upm.SetMIMEType(this._contentType, this._key);
								if (!ValidateMIMEType(this._contentType))
								{
									this.IsError = true;
									this._upm.SetError(FileError.MimeTypeValidation, this._key);
									break;
								}
							}
							else if (dictHeader.ContainsKey("name"))
							{
								if (this._additionalDataFields == null) {
									this._additionalDataFields = new List<AdditionalDataField>();
									if (this._uploadInfo != null) {
										this._uploadInfo.AdditionalDataFields = this._additionalDataFields;
									}
								}
								// M.H. 14 May 2015 Fix for bug 193216: The name property of the AdditionalDataFields has extra quotation marks in it.
								// trim name of the datafield - remove " from value for name
								this._additionalDataFields.Add(new AdditionalDataField() { Name = dictHeader["name"].Trim('"')});
							}
							this._buffer = null;
							i = posEOH + EOH.Length;
							continue;
						}
						else
						{
							this.IsError = true;
							this._upm.SetError(FileError.InternalErrorHeaderParsing, this._key);
							break;
						}
                    }
                    else
                    {
                        // if we enter here this means that buffer size - size of the chunk - is very small and this 
                        // chunk contains part of the header but not whole header
                        this._buffer = new byte[inputLength - posBoundary];
                        Buffer.BlockCopy(input, posBoundary, this._buffer, 0, inputLength - posBoundary);

                        this._isInHeader = true;
                        this._isInRequestBody = false;
                        break;//exit loop - in next call we can check
                    }
                }
                else
                {
                    // just buffer the remaining bytes
                    this._buffer = new byte[inputLength - i];
                    Buffer.BlockCopy(input, i, this._buffer, 0, inputLength - i);
                    this._isInHeader = true;
                    this._isInRequestBody = false;
                    this._isInFile = false;
                    break;
                }
            }
            
            return true;
        }

        /// <summary>
        /// Set flag for cancelling file to be true
        /// </summary>
        internal void CancelUpload()
        {
            this._isCancelUpload = true;
            return;
        }

        /// <summary>
        /// Delete file - usually when file upload is interrupted.  
        /// Usually when the browser is closed, connection is dropped, etc.        
        /// </summary>
        /// <param name="isClientDisconnected"></param>
        /// <param name="isToRemoveWithoutDelay"></param>
        internal void RemoveFile(bool isClientDisconnected, bool isToRemoveWithoutDelay)
        {
            // M.H. 12 May 2011 - Fix bug 74298 - add attribute isToRemoveWithoutDelay
            this._upm.RemoveUploadInfo(this._key, isClientDisconnected, isToRemoveWithoutDelay);
            if (this._fw != null)
            {
                this._fw.Dispose();
                this._fw.DeleteTemporaryFile();
            }
        }
        #endregion

        #region Constructors
        internal RequestProcessor(Encoding encoding, string boundary, long fileLength, string key, string controlId)
        {
            this._buffer = null;
            this._encoding = encoding;
            BOUNDARY = _encoding.GetBytes(boundary);
            EOF = _encoding.GetBytes(boundary + "--\r\n");
            EOH = _encoding.GetBytes("\r\n\r\n");
            CR = _encoding.GetBytes("\r");
            ENDREQUEST = _encoding.GetBytes("\r\n" + boundary);
            CRLF = _encoding.GetBytes("\r\n");
            this._key = key;
            this._controlId = controlId;
            //this._fw = new FileWriter(this._key);
            this._fileLength = fileLength;
            this._upm = UploadProgressManager.Instance;
            this._isCustomUpload = this._upm._isCustomUpload;
        }
        #endregion

        #region Private Methods
        /// <summary>
        /// Creates uploadInfo object and tries to start saving file(creates file). Returns false if creating temporary file fails(for instance specified upload path is not correct)
        /// </summary>
        /// <param name="fileName"></param>
        /// <returns></returns>
        private bool StartFile(string fileName)
        {
            string tmpFileName = string.Empty;
            long fl;
            //this._fw = new FileWriter(this._key);

            if (!string.IsNullOrEmpty(fileName))
            {
                this._isInFile = true;
                this._fw = new FileWriter(_key);
                fl = this._fileLength;
                this._fileLength = fl - (this._sizeRequestHeader + EOF.Length + CRLF.Length);
                if (this._fileLength < 0)
                {
                    this._fileLength = fl;
                }
                this._uploadInfo = this._upm.UploadNewFile(fileName, tmpFileName, this._fw.DirectoryPath, this._fileLength, this._currentlyUploadedBytes, this._key, this._controlId, this._contentType, this);
                if (this._uploadInfo == null)
                {
                    return false;
                }
                // M.H. 30 May 2014 Fix for bug #172467: Wrong server error is thrown when there is no valid upload path under IE 8/9
                tmpFileName = this._fw.StartFile(fileName);
                this._uploadInfo.TemporaryFileName = tmpFileName;
                // M.H. 30 May 2014 Fix for bug #172467: Wrong server error is thrown when there is no valid upload path under IE 8/9
                if (this._uploadInfo.Error != FileError.None) {
                    return false;
                }
            }
            else
            {
                this._upm.SetError(FileError.InternalErrorHeaderParsing, this._key);
                this._isInFile = false;
                this.IsError = true;
                return false;
            }
            return true;
        }

        /// <summary>
        /// Validate by MIME types
        /// </summary>
        /// <param name="contentType"></param>
        /// <returns></returns>
        private bool ValidateMIMEType(string contentType)
        {
            string allowedMIMEType = UploadSettings.AllowedMimeTypes;

            if (allowedMIMEType == "*" || String.IsNullOrEmpty(allowedMIMEType))
            {
                return true;
            }

            if (string.IsNullOrEmpty(allowedMIMEType))
            {
                return false;
            }

            allowedMIMEType = String.Format("{0}{1}{0}", UploadSettings.ALLOWED_MIME_TYPE_SEPARATOR, allowedMIMEType);
            contentType = String.Format("{0}{1}{0}", UploadSettings.ALLOWED_MIME_TYPE_SEPARATOR, contentType);

            if (allowedMIMEType.Contains(contentType))
            {
                return true;
            }

            return false;
        }

        /// <summary>
        /// Saving the bytes from request chunk to file
        /// </summary>
        /// <param name="arr"></param>
        /// <param name="offset"></param>
        /// <param name="count"></param>
        /// <param name="inFile"></param>
        private void SaveContent(byte[] arr, int offset, int count, bool inFile)
        {
			bool isMemoryStream, isCancelledFileUploading = false;
			AdditionalDataField additionalDF;
			if (!inFile && count > 0 && 
				this._additionalDataFields != null) {
				if (this._additionalDataFields.Count > 0)
				{
					additionalDF = this._additionalDataFields[this._additionalDataFields.Count - 1];
					if (additionalDF.Value == null)
					{
						additionalDF.Value = "";
					}
					additionalDF.Value += _encoding.GetString(arr, offset, count);
				}
				return;
			}
            if (count <= 0 || this._fw == null)
                return;

            if (inFile)
            {
				isMemoryStream = (this._fw.SaveTypeStream == FileSaveType.MemoryStream);
				// if save type is memory stream and we cancel it
				if (isMemoryStream && this._upm.FileUploading(this._uploadInfo, arr, offset, count))
				{
					isCancelledFileUploading = true;
				}
                if (!isCancelledFileUploading && !this._fw.Write(arr, offset, count))
                {
                    this._isCancelUpload = true;
					return;
                }
                
                this._currentlyUploadedBytes += count;
                if (this._uploadInfo != null)
                {
                    this._uploadInfo.UploadedBytes = this._currentlyUploadedBytes;
                    NotifyChangingUploadInfo();
                }
            }
        }

        private void NotifyChangingUploadInfo()
        {
            if (this._isCustomUpload)
            {
                this._upm.UpdateUploadInfo(this._key, this._uploadInfo);
            }
        }
        /// <summary>
        /// Analyzing and parsing header
        /// </summary>
        /// <param name="input">header in byte array</param>
        /// <param name="startOfHeader">start of header in byte array</param>
        /// <param name="endOfHeader">end of header in byte array</param>
        /// <returns></returns>
        private Dictionary<string, string> ParseHeader(byte[] input, int startOfHeader, int endOfHeader)
        {
            string fn, hp, header = _encoding.GetString(input, startOfHeader, endOfHeader - startOfHeader);
            int start, end, startIndFN, endIndFN;
            bool fnParsed = false;
            Dictionary<string, string> dictHeader;
            string[] headerLines;

            start = header.IndexOf("\r\n", 0);
            if (start < 0) return null;
            end = header.IndexOf("\r\n\r", start);
            if (end < 0) return null;
            header = header.Substring(start, end - start);
            dictHeader = new Dictionary<string, string>();
            headerLines = System.Text.RegularExpressions.Regex.Split(header, "\r\n");

            foreach (string headerParts in headerLines)
            {
                hp = headerParts;
                // M.H. 10 May 2016 Fix for bug 213539: Filename is truncated on the server if it contains ";" in it
                if (!fnParsed)
                {
                    startIndFN = headerParts.IndexOf("filename=");
                    if (startIndFN >= 0)
                    {
                        endIndFN = headerParts.IndexOf("\";", startIndFN);
                        if (endIndFN == -1)
                        {
                            fn = headerParts.Substring(startIndFN);
                        }
                        else
                        {
                            fn = headerParts.Substring(startIndFN, endIndFN - startIndFN);
                        }
                        fnParsed = true;
                        if (!dictHeader.ContainsKey("filename"))
                        {
                            dictHeader.Add("filename", fn.Substring(fn.IndexOf("=") + 1).TrimEnd(';'));
                        }
                        hp = hp.Replace(fn, "");
                    }
                }
                string[] lineParts = hp.Split(';');

                for (int i = 0; i < lineParts.Length; i++)
                {
                    string[] p;

                    if (i == 0)
                        p = lineParts[i].Split(':');
                    else
                        p = lineParts[i].Split('=');

                    if (p.Length == 2)
                    {
                        dictHeader.Add(p[0].Trim(), p[1].Trim());
                    }
                }
            }
            return dictHeader;
        }


        #region Helper methods for processing request - analyzing byte array
        /// <summary>
        /// Check if one byte array contains other byte array
        /// </summary>
        /// <param name="source"></param>
        /// <param name="search"></param>
        /// <param name="startIndex"></param>
        /// <returns></returns>
        private int CheckArrayContainsArray(byte[] source, byte[] search, int startIndex)
        {
            int sourceLength = source.Length,
                searchLength = search.Length,
                j = 0,
                position = Array.LastIndexOf<byte>(source, search[0]);

            if (position == -1 || position < startIndex || sourceLength - position >= searchLength)
                return -1;

            for (int i = position; i < sourceLength; i++)
            {
                if (search[j++] != source[i])
                {
                    position = -1;
                    break;
                }
            }

            return position;
        }

        /// <summary>
        /// Finds the first occurance of the byte array
        /// </summary>
        /// <param name="source"></param>
        /// <param name="search"></param>
        /// <returns></returns>
        private int LastIndexOf(byte[] source, byte[] search)
        {
            return LastIndexOf(source, search, 0);
        }

        /// <summary>
        /// Finds the last index of byte array
        /// </summary>
        /// <param name="source"></param>
        /// <param name="search"></param>
        /// <param name="startSearch"></param>
        /// <returns></returns>
        private int LastIndexOf(byte[] source, byte[] search, int startSearch)
        {
            int sourceLength = source.Length,
                searchLength = search.Length,
                i,
                pos = Array.LastIndexOf<byte>(source, search[0]),
                j = pos;

            if (pos == -1 || pos < startSearch || searchLength > sourceLength - startSearch)
                return -1;

            if (sourceLength - pos < searchLength)
                j = sourceLength - searchLength;

            while (j >= startSearch)
            {
                pos = Array.LastIndexOf<byte>(source, search[0]);

                if (pos != -1)
                {
                    if (pos < startSearch)
                    {
                        return -1;
                    }

                    for (i = 1; i < searchLength; i++)
                    {
                        if (search[i] != source[pos + i])
                        {
                            pos = -1;
                            break;
                        }
                    }

                    if (pos != -1)
                        return pos;
                }
            }

            return -1;
        }

        /// <summary>
        /// Finds the first index of byte array
        /// </summary>
        /// <param name="source"></param>
        /// <param name="search"></param>
        /// <returns></returns>
        private int FirstIndexOf(byte[] source, byte[] search)
        {
            return FirstIndexOf(source, search, 0);
        }

        /// <summary>
        /// Finds the first index of byte array
        /// </summary>
        /// <param name="source"></param>
        /// <param name="search"></param>
        /// <param name="srcOffset"></param>
        /// <returns></returns>
        private int FirstIndexOf(byte[] source, byte[] search, int srcOffset)
        {
            int sourceLength = source.Length,
                searchLength = search.Length,
                j = 1,
                pos = Array.IndexOf<byte>(source, search[0], srcOffset),
                foundPos = pos;

            if (pos == -1 || j == searchLength)
                return foundPos;

            for (int i = pos + 1; i < sourceLength; i++)
            {
                if (search[j++] == source[i])
                {
                    if (j == searchLength)
                        return foundPos;
                }
                else
                {
                    pos = Array.IndexOf<byte>(source, search[0], i);

                    if (pos == -1)
                        return -1;

                    j = 1;
                    foundPos = pos;
                    i = pos;
                }
            }

            return -1;
        }
        #endregion
        #endregion

        #region Implementing IDisposable interface
        /// <summary>
        /// Dispose file stream
        /// </summary>
        void IDisposable.Dispose()
        {
            if (_fw != null)
            {
                _fw.Dispose();
            }
        }
        #endregion
    }
}
