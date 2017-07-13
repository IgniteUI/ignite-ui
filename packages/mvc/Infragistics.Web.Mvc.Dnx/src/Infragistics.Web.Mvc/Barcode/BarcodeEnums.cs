#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// BarsFillMode specifies how the grid fills within the barcode control dimensions.
    /// </summary>
    public enum BarsFillMode
    {
        /// <summary>
        /// FillSpace mode ensures that the barcode grid fills the control dimensions.
        /// </summary>
        FillSpace,
        /// <summary>
        /// EnsureEqualSize mode ensures that every grid column/row has the same pixels number width/height. 
        /// The sum of all columns/rows pixels may be less than the width/height of the control.
        /// </summary>
        EnsureEqualSize
    }

    /// <summary>
    /// Enumerated Type that represents a header display mode.
    /// </summary>
    public enum HeaderDisplayMode
    {
        /// <summary>
        /// Hide the header.
        /// </summary>
        Hide,

        /// <summary>
        /// Show the header.
        /// </summary>
        Show
    };

    /// <summary>
    /// Size of the symblol represented in terms of its position in the sequence of 
    /// permissible sizes from 21x21 modules (Version 1) to 177x177 modules (Version 40)
    /// for the QR Code symbols.
    /// </summary>
    public enum SizeVersion
    {
        /// <summary>
        /// If set, the QR code barcode set internally the smallest version that will 
        /// accommodate the data.
        /// </summary>
        Undefined = 0,
        /// <summary>
        /// Version1 defines size of 21x21 modules for the symbol.
        /// </summary>
        Version1 = 1,
        /// <summary>
        /// Version2 defines size of 25x25 modules for the symbol.
        /// </summary>
        Version2 = 2,
        /// <summary>
        /// Version3 defines size of 29x29 modules for the symbol.
        /// </summary>
        Version3 = 3,
        /// <summary>
        /// Version4 defines size of 33x33 modules for the symbol.
        /// </summary>
        Version4 = 4,
        /// <summary>
        /// Version5 defines size of 37x37 modules for the symbol.
        /// </summary>
        Version5 = 5,
        /// <summary>
        /// Version6 defines size of 41x41 modules for the symbol.
        /// </summary>
        Version6 = 6,
        /// <summary>
        /// Version7 defines size of 45x45 modules for the symbol.
        /// </summary>
        Version7 = 7,
        /// <summary>
        /// Version8 defines size of 49x49 modules for the symbol.
        /// </summary>
        Version8 = 8,
        /// <summary>
        /// Version9 defines size of 53x53 modules for the symbol.
        /// </summary>
        Version9 = 9,
        /// <summary>
        /// Version10 defines size of 57x57 modules for the symbol.
        /// </summary>
        Version10 = 10,
        /// <summary>
        /// Version11 defines size of 61x61 modules for the symbol.
        /// </summary>
        Version11 = 11,
        /// <summary>
        /// Version12 defines size of 65x65 modules for the symbol.
        /// </summary>
        Version12 = 12,
        /// <summary>
        /// Version13 defines size of 69x69 modules for the symbol.
        /// </summary>
        Version13 = 13,
        /// <summary>
        /// Version14 defines size of 73x73 modules for the symbol.
        /// </summary>
        Version14 = 14,
        /// <summary>
        /// Version15 defines size of 77x77 modules for the symbol.
        /// </summary>
        Version15 = 15,
        /// <summary>
        /// Version16 defines size of 81x81 modules for the symbol.
        /// </summary>
        Version16 = 16,
        /// <summary>
        /// Version17 defines size of 85x85 modules for the symbol.
        /// </summary>
        Version17 = 17,
        /// <summary>
        /// Version18 defines size of 89x89 modules for the symbol.
        /// </summary>
        Version18 = 18,
        /// <summary>
        /// Version19 defines size of 93x93 modules for the symbol.
        /// </summary>
        Version19 = 19,
        /// <summary>
        /// Version20 defines size of 97x97 modules for the symbol.
        /// </summary>
        Version20 = 20,
        /// <summary>
        /// Version21 defines size of 101x101 modules for the symbol.
        /// </summary>
        Version21 = 21,
        /// <summary>
        /// Version22 defines size of 105x105 modules for the symbol.
        /// </summary>
        Version22 = 22,
        /// <summary>
        /// Version23 defines size of 109x109 modules for the symbol.
        /// </summary>
        Version23 = 23,
        /// <summary>
        /// Version24 defines size of 113x113 modules for the symbol.
        /// </summary>
        Version24 = 24,
        /// <summary>
        /// Version25 defines size of 117x117 modules for the symbol.
        /// </summary>
        Version25 = 25,
        /// <summary>
        /// Version26 defines size of 121x121 modules for the symbol.
        /// </summary>
        Version26 = 26,
        /// <summary>
        /// Version27 defines size of 125x125 modules for the symbol.
        /// </summary>
        Version27 = 27,
        /// <summary>
        /// Version28 defines size of 129x129 modules for the symbol.
        /// </summary>
        Version28 = 28,
        /// <summary>
        /// Version29 defines size of 133x133 modules for the symbol.
        /// </summary>
        Version29 = 29,
        /// <summary>
        /// Version30 defines size of 137x137 modules for the symbol.
        /// </summary>
        Version30 = 30,
        /// <summary>
        /// Version31 defines size of 141x141 modules for the symbol.
        /// </summary>
        Version31 = 31,
        /// <summary>
        /// Version32 defines size of 145x145 modules for the symbol.
        /// </summary>
        Version32 = 32,
        /// <summary>
        /// Version33 defines size of 149x149 modules for the symbol.
        /// </summary>
        Version33 = 33,
        /// <summary>
        /// Version34 defines size of 153x153 modules for the symbol.
        /// </summary>
        Version34 = 34,
        /// <summary>
        /// Version35 defines size of 157x157 modules for the symbol.
        /// </summary>
        Version35 = 35,
        /// <summary>
        /// Version36 defines size of 161x161 modules for the symbol.
        /// </summary>
        Version36 = 36,
        /// <summary>
        /// Version37 defines size of 165x165 modules for the symbol.
        /// </summary>
        Version37 = 37,
        /// <summary>
        /// Version38 defines size of 169x169 modules for the symbol.
        /// </summary>
        Version38 = 38,
        /// <summary>
        /// Version39 defines size of 173x173 modules for the symbol.
        /// </summary>
        Version39 = 39,
        /// <summary>
        /// Version40 defines size of 177x177 modules for the symbol.
        /// </summary>
        Version40 = 40
    }

    /// <summary>
    /// QRCodeErrorCorrectionLevel defines the four level of Reed-Solomon error correction for the QR Code symbol.
    /// </summary>
    public enum QRCodeErrorCorrectionLevel
    {
        /// <summary>
        /// Low error correction level allows recovery of 7% of the symbol codewords.
        /// </summary>
        Low = 1,
        /// <summary>
        /// Medium error correction level allows recovery of 15% of the symbol codewords.
        /// </summary>
        Medium = 0,
        /// <summary>
        /// Quartil error correction level allows recovery of 25% of the symbol codewords.
        /// </summary>
        Quartil = 3,
        /// <summary>
        /// High error correction level allows recovery of 30% of the symbol codewords.
        /// </summary>
        High = 2
    }

    /// <summary>
    /// Specifies the encoding mode for compacting the data for the QR Code symbol. The modes are based on the
    /// character values and assignments associated with the default ECI (ECI 000003 representing the ISO/IEC 8859-1
    /// character set).
    /// </summary>
    public enum EncodingMode
    {
        /// <summary>
        /// When Undefined encoding mode is set, the QR code barcode internally switches between modes as necessary 
        /// in order to achieve the most efficient conversion of data into a binary string.
        /// </summary>
        Undefined = -1,
        /// <summary>
        /// Numeric mode encodes data from decimal digit set (0-9). Normally 3 data characters
        /// are represented by 10 bits.
        /// </summary>
        Numeric = 0,
        /// <summary>
        /// Alphanumerc mode encodes data from a set of 45 characters (digits 0-9, 
        /// upper case letters A-Z, nine other characters: space, $ % * + _ . / : ).
        /// Normally two input characters are represented by 11 bits.
        /// </summary>
        Alphanumeric = 1,
        /// <summary>
        /// In Byte mode the data is encoded at 8 bits per character.
        /// The character set of the Byte encoding mode is byte data (by default it is ISO/IEC 8859-1 character set). 
        /// </summary>
        Byte = 2,
        /// <summary>
        /// The Kanji mode efficiently encodes Kanji characters in accordance with the Shift JIS system based on
        /// JIS X 0208. Each two-byte character value is compactedd to a 13-bit binary codeword.
        /// </summary>
        Kanji = 3
    }

    /// <summary>
    /// Fnc1Mode indicator is used for messages containing specific data formats. Fnc1Mode applies to the entire symbol 
    /// and is not affected by subsequent mode indicators.
    /// </summary>
    public enum Fnc1Mode
    {
        /// <summary>
        /// Do not use any Fnc1 symbols, i.e. the data is not identified according to specific predefined industry 
        /// or application specifications.
        /// </summary>
        None = 0,
        /// <summary>
        /// Uses Fnc1 symbol in the first position of the character in Code 128 symbols 
        /// and designates data formatted in accordance with the GS1 General Specification.
        /// </summary>
        Gs1 = 1,
        /// <summary>
        /// Uses Fnc1 symbol in the second position of the character in Code 128 symbols
        /// and designates data formatted in accordane with a specific indystry application previously agreed with AIM Inc.
        /// </summary>
        Industry = 2
    }

    /// <summary>
    /// Gets or sets a value that describes how an Image should be stretched to fill the destination rectangle.
    /// </summary>
    public enum Stretch
    {
        /// <summary>
        /// The content preserves its original size.
        /// </summary>
        None = 0,
        /// <summary>
        /// The content is resized to fill the destination dimensions. The aspect ratio is not preserved. 
        /// </summary>
        Fill = 1,
        /// <summary>
        /// The content is resized to fit in the destination dimensions while it preserves its native aspect ratio.
        /// </summary>
        Uniform = 2,
        /// <summary>
        /// The content is resized to fill the destination dimensions while it preserves its native aspect ratio. If the aspect ratio of the destination rectangle differs from the source, the source content is clipped to fit in the destination dimensions.
        /// </summary>
        UniformToFill = 3,
    }
}