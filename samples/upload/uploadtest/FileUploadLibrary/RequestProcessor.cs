using System;
using System.Collections.Generic;
using System.Text;
using System.Text.RegularExpressions;
using System.IO;
using System.Diagnostics;

namespace igFileUploader_prototype
{
    /// <summary>
    /// Class which manages processing http request - analyze header, analyzing and processing file chunks from http request
    /// </summary>
    public class RequestProcessor : IDisposable
    {
        #region Members
        long _fileLength;
        int _currentlyUploadedBytes = 0;

        string _contentType,
                _controlId,
                _key = "";

        byte[] _buffer,
                EOF,
                BOUNDARY,
                EOH,
                CRLF,
                ENDREQUEST,
                CR;

        bool _isCancelUpload = false,
                _isInRequestBody = false,
                _isInHeader = false,
                _isInFile = false,
                _isError = false;

        Encoding _encoding;
        FileWriter _fw = null;
        MemoryStream _formContent;
        UploadProgressManager _upm;
        #endregion

        #region Properties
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
                            //if we not writing file we should add last CRLF
                            if (!this._isInFile)
                                countToWrite += CRLF.Length;
                            SaveContent(input, i, countToWrite, this._isInFile);
                        }

                        //end of file
                        if (this._isInFile)
                        {
                            this._fw.Dispose();
                            //fire event for finishing file                            
                            isToDeleteFile = this._upm.SetFinishingFile(this._key);
                            if (isToDeleteFile)
                            {
                                this._fw.DeleteTemporaryFile();
                            }
                            else
                            {
                                this._fw.SaveFile();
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
                        int posCR = LastIndexOf(input, CR, i);

                        if (posCR != -1 && CheckArrayContainsArray(input, ENDREQUEST, i) != -1)
                        {
                            // if there is countent before CR to be saved
                            if (posCR - i > 0)
                                SaveContent(input, i, posCR - i, this._isInFile);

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
                            SaveContent(input, i, inputLength - i, this._isInFile);
                        }
                        break;
                    }
                }

                if (this._isInHeader)
                {
                    posEOH = FirstIndexOf(input, EOH, i);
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

                posBoundary = FirstIndexOf(input, BOUNDARY, i);

                // check for boundary which is delimeter and also could be part of EOF                
                if (posBoundary != -1)
                {
                    if (posBoundary == posEOF)
                    {
                        SaveContent(input, posBoundary, inputLength - posBoundary, false);
                        break;
                        // end of the whole request!!!
                    }

                    posEOH = FirstIndexOf(input, EOH, posBoundary);

                    if (posEOH != -1)
                    {
                        // we have the whole header
                        this._isInHeader = false;
                        this._isInRequestBody = true;
                        // analyze header
                        try
                        {
                            dictHeader = this.ParseHeader(input, posBoundary, posEOH + EOH.Length - 1);
                        }
                        catch (Exception ex)
                        {
                            Trace.TraceError("Could not parse header in request processor. Throw exception: {0}", ex.Message);
                        }
                        if (dictHeader != null && dictHeader.ContainsKey("filename") && dictHeader.ContainsKey("Content-Type"))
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

                            this.StartFile(fileName);

                            this._contentType = dictHeader["Content-Type"];
                            this._upm.SetMIMEType(this._contentType, this._key);

                            if (!ValidateMIMEType(this._contentType))
                            {
                                this.IsError = true;
                                this._upm.SetError(FileError.MIMETypeValidation, this._key);
                                break;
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

            this._currentlyUploadedBytes += count;
            this._upm.SetUploadedBytes(count, this._key);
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
        internal void RemoveFile(bool isClientDisconnected)
        {
            this._upm.RemoveFileInformation(this._key, isClientDisconnected);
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
            this._formContent = new MemoryStream();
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
        }
        #endregion

        #region Private Methods
        private void StartFile(string fileName)
        {
            string tmpFileName = "";
            //this._fw = new FileWriter(this._key);

            if (!string.IsNullOrEmpty(fileName))
            {
                this._isInFile = true;
                this._fw = new FileWriter(_key);
                tmpFileName = this._fw.StartFile(fileName);

                this._upm.UploadNewFile(fileName, tmpFileName, this._fw.DirectoryPath, this._fileLength, this._currentlyUploadedBytes, this._key, this._controlId, this);
            }
            else
            {
                this._upm.SetError(FileError.InternalErrorHeaderParsing, this._key);
                this._isInFile = false;
                this.IsError = true;
            }
        }

        /// <summary>
        /// Validate by MIME types
        /// </summary>
        /// <param name="contentType"></param>
        /// <returns></returns>
        private bool ValidateMIMEType(string contentType)
        {
            string allowedMIMEType = Settings.AllowedMimeTypes;

            if (allowedMIMEType == "*" || String.IsNullOrEmpty(allowedMIMEType))
            {
                return true;
            }

            if (string.IsNullOrEmpty(allowedMIMEType))
            {
                return false;
            }

            allowedMIMEType = String.Format("{0}{1}{0}", Settings.ALLOWED_MIME_TYPE_SEPARATOR, allowedMIMEType);
            contentType = String.Format("{0}{1}{0}", Settings.ALLOWED_MIME_TYPE_SEPARATOR, contentType);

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
            if (count <= 0 || _fw == null)
                return;

            if (inFile)
            {
                if (!_fw.Write(arr, offset, count))
                    _isCancelUpload = true;
            }
            else
            {
                _formContent.Write(arr, offset, count);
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
            string header = _encoding.GetString(input, startOfHeader, endOfHeader - startOfHeader);
            int start, end;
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
                string[] lineParts = headerParts.Split(';');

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
