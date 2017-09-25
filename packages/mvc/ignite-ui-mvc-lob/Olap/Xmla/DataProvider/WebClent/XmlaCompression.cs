using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;

namespace Infragistics.Olap.Xmla
{
    internal class XmlaCompression
    {
         /// <summary>
        /// https://msdn.microsoft.com/en-us/library/ee320884(v=sql.105).aspx // protocol layout
        /// https://msdn.microsoft.com/en-us/library/ee334172(v=sql.105).aspx // decompresion algorithm
        /// </summary>
        /// <param name="compressedStream"></param>
        /// <returns></returns>
        public static Stream Decompress(byte[] compressedStream)
        {
            var buffer = compressedStream;
            MemoryStream decompressedStream = new MemoryStream();
            //using (BinaryReader br = new BinaryReader(ms))
            //using (BinaryWriter bw = new BinaryWriter(decompressedStream, Encoding.UTF8))
            BinaryWriter bw = new BinaryWriter(decompressedStream, Encoding.UTF8);
            {
                int count = 0;
                for (var index = 0; index < buffer.Length; )
                {
                    count++;
                    try
                    {
                        int originalSize = ReadInt32(buffer, index);
                        int compressedSize = ReadInt32(buffer, index + 4); // compressed size is ignored
                        index += 8;
                        if (compressedSize == originalSize)
                        {
                            bw.Write(buffer, index, originalSize);
                            index += originalSize;
                            continue;
                        }
                        bw.Write(DecompressDataBlock(buffer, originalSize, index));
                        index += compressedSize;
                    }
                    catch (EndOfStreamException)
                    {
                        // I've not tested data with multiple compressed data blocks,
                        // and I'm not sure the best way to handle them in the
                        // context of a stream that isn't seekable
                        Console.WriteLine("Decompression completed");
                        break;
                    }
                }
            }

            //compressedStream.Dispose();
            decompressedStream.Flush();
            decompressedStream.Seek(0, SeekOrigin.Begin);
            return decompressedStream;
        }

        private static byte[] DecompressDataBlock(byte[] inputBuffer, int originalSize, int startIndex)
        {
            var outputBuffer = new byte[originalSize];
            int kindBit = 0;
            int kind = 0;
            bool haveNibble = false;
            long outputBufferIndex = 0;
            long inputBufferIndex = startIndex; // ignore first 8 bytes with size info
            int nibbleValue = 0;

            while (outputBufferIndex < originalSize)
            {
                if (kindBit == 0)
                {
                    kind = inputBuffer[inputBufferIndex] +
                          (inputBuffer[inputBufferIndex + 1] << 8) +
                          (inputBuffer[inputBufferIndex + 2] << 16) +
                          (inputBuffer[inputBufferIndex + 3] << 24);

                    inputBufferIndex += 4;
                    kindBit = 32;
                }

                --kindBit;
                if ((kind & (1 << kindBit)) == 0)
                {
                    outputBuffer[outputBufferIndex] = inputBuffer[inputBufferIndex];
                    ++inputBufferIndex;
                    ++outputBufferIndex;
                }
                else
                {
                    int length = inputBuffer[inputBufferIndex] + (inputBuffer[inputBufferIndex + 1] << 8);
                    inputBufferIndex += 2;
                    int offset = length >> 3;
                    length = length & 7;
                    if (length == 7)
                    {
                        if (haveNibble == false)
                        {
                            haveNibble = true;
                            nibbleValue = inputBuffer[inputBufferIndex];
                            length = nibbleValue & 15;
                            ++inputBufferIndex;
                        }
                        else
                        {
                            length = (nibbleValue >> 4);
                            haveNibble = false;
                        }
                        if (length == 15)
                        {
                            length = inputBuffer[inputBufferIndex];
                            ++inputBufferIndex;
                            if (length == 255)
                            {
                                length = inputBuffer[inputBufferIndex] + (inputBuffer[inputBufferIndex + 1] << 8);
                                inputBufferIndex += 2;
                                length -= 22;
                            }

                            length += 15;
                        }

                        length += 7;
                    }

                    length += 3;

                    while (length != 0)
                    {
                        outputBuffer[outputBufferIndex] = outputBuffer[outputBufferIndex - offset - 1];
                        ++outputBufferIndex;
                        --length;
                    }
                }
            }

            return outputBuffer;
        }

        private static int ReadInt32(byte[] stream, int startIndex)
        {
            byte[] bytes = new byte[4];
            bytes[0] = stream[startIndex];
            bytes[1] = stream[startIndex + 1];
            bytes[2] = stream[startIndex + 2];
            bytes[3] = stream[startIndex + 3];

            // If the system architecture is little-endian (that is, little end first), 
            // reverse the byte array. 
            if (!BitConverter.IsLittleEndian)
                Array.Reverse(bytes);

            int i = BitConverter.ToInt32(bytes, 0);
            return i;
        }
    }
}
