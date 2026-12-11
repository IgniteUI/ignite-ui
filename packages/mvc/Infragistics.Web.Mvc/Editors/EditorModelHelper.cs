using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Diagnostics;

namespace Infragistics.Web.Mvc
{
	internal class EditorModel<TValue, TListItem, TDataModeEnum> : ModelWidgetBase where TDataModeEnum : struct
	{
		#region Constructor
		internal EditorModel(int type)
		{
			this.Type = type;
		}
		#endregion

		#region Internal Properties
		internal string InputName
		{
			get { return GetString("inputName"); }
			set { SetString("inputName", value); }
		}

		internal string ServerDecimalSeparator
		{
			get { return GetString("_vsFormat"); }
			set { SetString("_vsFormat", value); }
		}

		internal int? Type
		{
			get { return GetInt("type"); }
			set { SetInt("type", value); }
		}

		internal TValue Value
		{
			get { return GetValue<TValue>("value"); }
			set { SetValue<TValue>("value", value); }
		}

		internal List<TListItem> ListItems
		{
			get { return GetIEnumerable<List<TListItem>>("listItems"); }
			set { SetIEnumerable<List<TListItem>>("listItems", value); }
		}

		internal TDataModeEnum? DataMode
		{
			get { return GetStringEnum<TDataModeEnum>("dataMode"); }
			set { SetStringEnum<TDataModeEnum>("dataMode", value); }
		}

		internal TextEditorButtonType? ButtonType
		{
			get { return GetStringEnum<TextEditorButtonType>("button"); }
			set { SetStringEnum<TextEditorButtonType>("button", value); }
		}

		internal TextEditorTextMode? TextMode
		{
			get { return GetStringEnum<TextEditorTextMode>("textMode"); }
			set { SetStringEnum<TextEditorTextMode>("textMode", value); }
		}

		internal TextEditorTextAlignment? TextAlignment
		{
			get { return GetStringEnum<TextEditorTextAlignment>("textAlign"); }
			set { SetStringEnum<TextEditorTextAlignment>("textAlign", value); }
		}

		internal TextEditorSelectionOnFocus? SelectionOnFocus
		{
			get { return (TextEditorSelectionOnFocus?)GetInt("selectionOnFocus"); }
			set { SetInt("selectionOnFocus", (int?)value); }
		}

		internal bool? Disabled
		{
			get { return GetBool("disabled"); }
			set { SetBool("disabled", value); }
		}

		internal bool? ReadOnly
		{
			get { return GetBool("readOnly"); }
			set { SetBool("readOnly", value); }
		}

		internal bool? SpinOnReadOnly
		{
			get { return GetBool("spinOnReadOnly"); }
			set { SetBool("spinOnReadOnly", value); }
		}

		internal bool? DropDownOnReadOnly
		{
			get { return GetBool("dropDownOnReadOnly"); }
			set { SetBool("dropDownOnReadOnly", value); }
		}

		internal int? Width
		{
			get { return GetInt("width"); }
			set { SetInt("width", value); }
		}

		internal int? Height
		{
			get { return GetInt("height"); }
			set { SetInt("height", value); }
		}

		internal bool? HideEnterKey
		{
			get { return GetBool("hideEnterKey"); }
			set { SetBool("hideEnterKey", value); }
		}

		internal string DropDownTriggers
		{
			get { return GetStringOption("dropDownTriggers"); }
			set { SetStringOption("dropDownTriggers", value); }
		}

		internal string NullText
		{
			get { return GetStringOption("nullText"); }
			set { SetStringOption("nullText", value); }
		}

		internal string Theme
		{
			get { return GetString("theme"); }
			set { SetString("theme", value); }
		}

        internal bool? RenderInContainer
        {
            get { return GetBool("renderInContainer");}
            set { SetBool("renderInContainer", value); }
        }

		internal bool? Required
		{
			get { return GetBool("required"); }
			set { SetBool("required", value); }
		}

		internal int? ListWidth
		{
			get { return GetInt("listWidth"); }
			set { SetInt("listWidth", value); }
		}

		internal int? ListMaxHeight
		{
			get { return GetInt("listMaxHeight"); }
			set { SetInt("listMaxHeight", value); }
		}

		internal int? ListColumns
		{
			get { return GetInt("listColumns"); }
			set { SetInt("listColumns", value); }
		}

		internal int? AnimationShowDuration
		{
			get { return GetInt("animationShowDuration"); }
			set { SetInt("animationShowDuration", value); }
		}

		internal int? AnimationHideDuration
		{
			get { return GetInt("animationHideDuration"); }
			set { SetInt("animationHideDuration", value); }
		}

		internal bool? ListDropDownAsChild
		{
			get { return GetBool("listDropDownAsChild"); }
			set { SetBool("listDropDownAsChild", value); }
		}

		internal bool? ListMatchIgnoreCase
		{
			get { return GetBool("listMatchIgnoreCase"); }
			set { SetBool("listMatchIgnoreCase", value); }
		}

		internal bool? ListMatchOnly
		{
			get { return GetBool("listMatchOnly"); }
			set { SetBool("listMatchOnly", value); }
		}

		internal bool? ListMatchContains
		{
			get { return GetBool("listMatchContains"); }
			set { SetBool("listMatchContains", value); }
		}

		internal bool? ListAutoComplete
		{
			get { return GetBool("listAutoComplete"); }
			set { SetBool("listAutoComplete", value); }
		}

		internal EditorValidatorOptions ValidatorOptions
		{
			get { return GetModel<EditorValidatorOptions>("validatorOptions"); }
			set { SetModel("validatorOptions", value); }
		}

		internal string Regional
		{
			get { return GetString("regional"); }
			set { SetString("regional", value); }
		}

		internal string PositivePattern
		{
			get { return GetString("positivePattern"); }
			set { SetString("positivePattern", value); }
		}

		internal string NegativePattern
		{
			get { return GetString("negativePattern"); }
			set { SetString("negativePattern", value); }
		}

		internal TValue MinValue
		{
			get { return GetValue<TValue>("minValue"); }
			set { SetValue<TValue>("minValue", value); }
		}

		internal TValue MaxValue
		{
			get { return GetValue<TValue>("maxValue"); }
			set { SetValue<TValue>("maxValue", value); }
		}

		internal int? MaxDecimals
		{
			get { return GetInt("maxDecimals"); }
			set { SetInt("maxDecimals", value); }
		}

		internal int? MinDecimals
		{
			get { return GetInt("minDecimals"); }
			set { SetInt("minDecimals", value); }
		}

		internal char? DecimalSeparator
		{
			get { return GetChar("decimalSeparator"); }
			set { SetChar("decimalSeparator", value); }
		}

		internal char? GroupSeparator
		{
			get { return GetChar("groupSeparator"); }
			set { SetChar("groupSeparator", value); }
		}

		internal NumericEditorScientificFormat? ScientificFormat
		{
			get 
			{
				string value = GetString("scientificFormat");

				switch (value)
				{
					case "E":
						return NumericEditorScientificFormat.E;
					case "E+":
						return NumericEditorScientificFormat.EPlus;
					case "e":
						return NumericEditorScientificFormat.e;
					case "e+":
						return NumericEditorScientificFormat.ePlus;
					default:
						return null;
				}
			}
			set 
			{
				string strVal;
				switch (value)
				{
					case NumericEditorScientificFormat.E:
						strVal = "E";
						break;
					case NumericEditorScientificFormat.EPlus:
						strVal = "E+";
						break;
					case NumericEditorScientificFormat.e:
						strVal = "e";
						break;
					case NumericEditorScientificFormat.ePlus:
						strVal = "e+";
						break;
					default:
						strVal = null;
						break;
				}
				SetString("scientificFormat", strVal);
			}
		}

		internal double? NullValue
		{
			get { return GetDouble("nullValue"); }
			set { SetDouble("nullValue", value); }
		}

		internal string Symbol
		{
			get { return GetStringOption("symbol"); }
			set { SetStringOption("symbol", value); }
		}

		internal int? DisplayFactor
		{
			get { return GetInt("displayFactor"); }
			set
			{
				if (value != null)
				{
					if (value.Value <= 0)
						value = null;

					//take the biggest number that is less then or equal to the provided value and is a power of 10
					value = Convert.ToInt32(Math.Pow(10, Math.Floor(Math.Log10(value.Value))));
				}

				SetInt("displayFactor", value);
			}
		}

		internal string DateDisplayFormat
		{
			get { return GetStringOption("dateDisplayFormat"); }
			set { SetStringOption("dateDisplayFormat", value); }
		}

		internal string DateInputFormat
		{
			get { return GetStringOption("dateInputFormat"); }
			set { SetStringOption("dateInputFormat", value); }
		}

		internal char? PromptCharacter
		{
			get { return GetChar("promptChar"); }
			set { SetChar("promptChar", value); }
		}

		internal char? PadCharacter
		{
			get { return GetChar("padChar"); }
			set { SetChar("padChar", value); }
		}

		internal char? EmptyCharacter
		{
			get { return GetChar("emptyChar"); }
			set { SetChar("emptyChar", value); }
		}

		internal bool? HideMaskOnFocus
		{
			get { return GetBool("hideMaskOnFocus"); }
			set { SetBool("hideMaskOnFocus", value); }
		}

		internal bool? ToUpper
		{
			get { return GetBool("toUpper"); }
			set { SetBool("toUpper", value); }
		}

		internal bool? ToLower
		{
			get { return GetBool("toLower"); }
			set { SetBool("toLower", value); }
		}

		internal string IncludeKeys
		{
			get { return GetStringOption("includeKeys"); }
			set { SetStringOption("includeKeys", value); }
		}

		internal string ExcludeKeys
		{
			get { return GetStringOption("excludeKeys"); }
			set { SetStringOption("excludeKeys", value); }
		}

		internal string InputMask
		{
			get { return GetStringOption("inputMask"); }
			set { SetStringOption("inputMask", value); }
		}

		internal int? SpinDelta
		{
			get { return GetInt("spinDelta"); }
			set { SetInt("spinDelta", value); }
		}

		#endregion // Internal Properties

		#region Get/SetOption
		internal char? GetCharOption(string name)	{ return GetChar(name); }
		internal int? GetIntOption(string name) { return GetInt(name); }
		internal bool? GetBoolOption(string name) { return GetBool(name); }
		internal string GetStringOption(string name) { return GetStringWithEscapeFilter(name); }
		internal string GetJSLiteralOption(string name) { return GetJSLiteral(name); }
		//
		internal void SetCharOption(string name, char? val) { SetChar(name, val); }
		internal void SetIntOption(string name, int? val) { SetInt(name, val); }
		internal void SetBoolOption(string name, bool? val) { SetBool(name, val); }
		internal void SetStringOption(string name, string val) { SetStringWithEscapeFilter(name, val); }
		internal void SetJSLiteralOption(string name, string val) { SetJSLiteral(name, val); }
		#endregion
	}
}