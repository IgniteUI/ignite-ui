#region using
using Microsoft.AspNetCore.Mvc.ModelBinding;
using Microsoft.AspNetCore.Mvc.ModelBinding.Validation;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using Microsoft.AspNetCore.Mvc.ViewFeatures.Internal;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
#endregion

#if MOBILE
using Infragistics.Web.Mvc;
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    #region example to use
    // To use that file, it should be included into a MVC project
    // View should contain links to js and css files. Example:
    /*
	<%@ Import Namespace="Infragistics.Web.Mvc" %>

	<head runat="server">
		 <title></title>
		 <link href="../../Content/Site.css" rel="stylesheet" type="text/css" />
		 <link href="../../Content/ui.theme.css" rel="stylesheet" type="text/css" />
		 <link href="../../Content/ig.ui.editors.css" rel="stylesheet" type="text/css" />
		 <script src="http://code.jquery.com/jquery-1.4.2.js" type="text/javascript"></script>
		 <script src="http://ajax.googleapis.com/ajax/libs/jqueryui/1.8.2/jquery-ui.js" type="text/javascript"></script>
		 <script src="../../Scripts/ig.ui.editors.js" type="text/javascript"></script>
	</head>

	<body>
		 <div class="page">
			<%= Html.Infragistics().TextEditor().ID("igEditor1").Render() %>
		 </div>
	</body>
	*/
    #endregion

    /// <summary>
    /// Extensions for data annotations
    /// </summary>
#if MOBILE
    public partial class InfragisticsMobileSuite<TModel>
#else
    public partial class InfragisticsSuite<TModel>
#endif
    {
        #region AdjustForDataAnnotation

        internal static object AdjustForDataAnnotations(IHtmlHelper<TModel> helper, ModelBase model, string name, bool editor,
            bool number, bool date, ModelMetadata metadata)
        {
            return AdjustForDataAnnotationsBase(helper, model, name, editor, number, date, metadata);
        }

        internal static object AdjustForDataAnnotationsBase(IHtmlHelper helper, ModelBase model, string name, bool editor, bool number, bool date, ModelMetadata metadata)
        {
            object retValue = null;
            object[] attributes = helper.GetDataAnnotationAttributes(name);
            int len = attributes == null ? 0 : attributes.Length;
            while (len-- > 0)
            {
#if !CLR2
                if (attributes[len] is EditableAttribute && !((EditableAttribute)attributes[len]).AllowEdit)
                {
#if !FREE
                    if (model is RatingModel)
                        model.SetObjectInternal("disabled", true);
                    else
#endif
                        model.SetObjectInternal("readOnly", true);
                }
#endif
                if (attributes[len] is DataTypeAttribute)
                {
                    DataType type = ((DataTypeAttribute)attributes[len]).DataType;
                    if (editor)
                    {
                        if (type == DataType.Password)
                            retValue = TextEditorTextMode.Password;
                        else if (type == DataType.MultilineText)
                            retValue = TextEditorTextMode.Multiline;
                    }
                }
                if (attributes[len] is DisplayFormatAttribute)
                {
                    string nullValue = ((DisplayFormatAttribute)attributes[len]).NullDisplayText;
                    if (!string.IsNullOrEmpty(nullValue))
                        model.SetObjectInternal("placeHolder", nullValue);
                    string format = ((DisplayFormatAttribute)attributes[len]).DataFormatString;
                    if (editor && !string.IsNullOrEmpty(format))
                    {
                        if (date)
                            model.SetObjectInternal("dateInputFormat", format);
                        else if (!number)
                            model.SetObjectInternal("inputMask", format);
                    }
                }
            }
            if (metadata == null)
                metadata = ExpressionMetadataProvider.FromStringExpression(name, helper.ViewData, helper.MetadataProvider).Metadata;
            var context = new Microsoft.AspNetCore.Mvc.ModelBinding.Validation.ModelValidatorProviderContext(metadata, new List<ValidatorItem>());

            // TODO: Get private readonly IModelValidatorProvider from DI? Like https://github.com/aspnet/Mvc/blob/master/src/Microsoft.AspNetCore.Mvc.Core/ModelBinding/Validation/ValidationVisitor.cs
            // Then this can work (potentially similar to old MVC):
            //var cache = new Microsoft.AspNetCore.Mvc.Internal.ClientValidatorCache();
            //IReadOnlyList<IClientModelValidator> validators = cache.GetValidators(metadata, _validatorProvider);

            List<ValidationAttribute> validators = new List<ValidationAttribute>();
            IReadOnlyList<object> results = (metadata == null) ? null : context.ModelMetadata.ValidatorMetadata;
            for (int i = 0; i < results.Count; i++)
            {
                validators.Add(((ValidationAttribute)results[i]));
            }

            if (validators != null)
            {
                FixValidation(validators, model, name, editor, number, date);
            }
           
            return retValue;
        }
        #endregion

        #region FixValidation
        private static void FixValidation(IEnumerable<ValidationAttribute> validators, ModelBase model, string name, bool editor, bool number, bool date)
        {
            EditorValidatorOptions validator = null;
            string message, type;
            bool valueRangeSet = false, lengthRangeSet = false, patternSet = false;
            foreach (ValidationAttribute v in validators)
            {
                type = v.GetType().Name;
                message = v.FormatErrorMessage(name);
                bool pairs = false;
                if (type.Equals("RequiredAttribute"))
                {
                    if (validator == null)
                        validator = new EditorValidatorOptions();
                    validator.Required = new ValidatorRule(message);
                }
                else if (type.Equals("EmailAddressAttribute"))
                {
                    if (validator == null)
                        validator = new EditorValidatorOptions();
                    validator.Email = new ValidatorRule(message);
                }
                else if (type.Equals("CreditCardAttribute"))
                {
                    if (validator == null)
                        validator = new EditorValidatorOptions();
                    validator.CreditCard = new ValidatorRule(message);
                }
                else if (type.Equals("RangeAttribute"))
                {
                    if (validator == null)
                        validator = new EditorValidatorOptions();
                    if (!string.IsNullOrEmpty(message))
                    {
                        validator.ValueRange = new ValueRangeValidatorRule(((RangeAttribute)v).Minimum, ((RangeAttribute)v).Maximum, message);
                        valueRangeSet = true;
                    }
                    pairs = true;
                }
                else if (type.Equals("MinLengthAttribute"))
                {
                    if (validator == null)
                        validator = new EditorValidatorOptions();
                    if (!string.IsNullOrEmpty(message))
                    {
                        if (validator.LengthRange.Max != null) {
                            validator.LengthRange.Min = ((MinLengthAttribute)v).Length;
                            validator.LengthRange.ErrorMessage = new RangeAttribute(Convert.ToDouble(validator.LengthRange.Min), Convert.ToDouble(validator.LengthRange.Max)).FormatErrorMessage(name);
                        }
                        else {
                            validator.LengthRange = new LengthRangeValidatorRule(((MinLengthAttribute)v).Length, null, message);
                        }

                        lengthRangeSet = true;
                    }
                    pairs = true;
                }
                else if (type.Equals("StringLengthAttribute")) {
                    if (validator == null)
                        validator = new EditorValidatorOptions();
                    if (!string.IsNullOrEmpty(message))
                    {
                        validator.LengthRange = new LengthRangeValidatorRule(((StringLengthAttribute)v).MinimumLength, ((StringLengthAttribute)v).MaximumLength, message);
                        lengthRangeSet = true;
                    }
                    pairs = true;
                }
                else if (type.Equals("MaxLengthAttribute")) {

                    if (validator == null)
                        validator = new EditorValidatorOptions();
                    if (!string.IsNullOrEmpty(message))
                    {
                        if (validator.LengthRange.Min != null)
                        {
                            validator.LengthRange.Max = ((MaxLengthAttribute)v).Length;
                            validator.LengthRange.ErrorMessage = new RangeAttribute(Convert.ToDouble(validator.LengthRange.Min), Convert.ToDouble(validator.LengthRange.Max)).FormatErrorMessage(name);
                        }
                        else
                        {
                            validator.LengthRange = new LengthRangeValidatorRule(null, ((MaxLengthAttribute)v).Length, message);
                        }

                        lengthRangeSet = true;
                    }
                    pairs = true;
                }
                else if (type.Equals("RegularExpressionAttribute"))
                {
                    if (validator == null)
                        validator = new EditorValidatorOptions();
                    if (!string.IsNullOrEmpty(message))
                    {
                        validator.Pattern = new PatternValidatorRule(((RegularExpressionAttribute)v).Pattern, message);
                        patternSet = true;
                    }

                    pairs = true;
                }
                else if (type.Equals("CompareAttribute"))
                {
                    if (validator == null)
                        validator = new EditorValidatorOptions();
                    if (!string.IsNullOrEmpty(message))
                    {
                        // Input name must be stripped of prefix and combined with model one:
                        // (what jQuery validate unobtrusive does on the client-side)
                        // TODO: OtherProperty not guaranteed to provide the actual ValidationParameters value! See above note on getting validators 
                        string target = ((CompareAttribute)v).OtherProperty;
                        if (target.StartsWith("*."))
                        {
                            target = target.Replace("*.", name.Substring(0, name.LastIndexOf(".") + 1));
                        }
                        target = ":input[name='" + target + "']";

                        validator.EqualTo = new EqualToValidatorRule(target, message);
                    }
                    pairs = true;
                }

                if (pairs)
                    {                      
                        //foreach (KeyValuePair<string, object> pair in rule.ValidationParameters)
                        //{
                        //    string key = pair.Key;
                        //    object val = pair.Value;
                        //    if (type.Equals("range"))
                        //    {
                        //        if (key.Equals("min"))
                        //        {
                        //            if (number && val is string)
                        //            {
                        //                try
                        //                {
                        //                    val = Convert.ChangeType((string)val, typeof(double));
                        //                }
                        //                catch
                        //                {
                        //                }
                        //            }
                        //            if (date && val is string)
                        //            {
                        //                try
                        //                {
                        //                    val = Convert.ChangeType((string)val, typeof(DateTime));
                        //                }
                        //                catch
                        //                {
                        //                }
                        //            }
                        //            if (validator == null)
                        //            {
                        //                validator = new EditorValidatorOptions();
                        //            }
                        //            if (valueRangeSet != true)
                        //            {
                        //                validator.ValueRange = new ValueRangeValidatorRule();
                        //                valueRangeSet = true;
                        //            }
                        //            validator.ValueRange.Min = val;
                        //            model.SetObjectInternal("minValue", val);
                        //        }
                        //        else if (key.Equals("max"))
                        //        {
                        //            if (number && val is string)
                        //            {
                        //                try
                        //                {
                        //                    val = Convert.ChangeType((string)val, typeof(double));
                        //                }
                        //                catch
                        //                {
                        //                }
                        //            }
                        //            if (date && val is string)
                        //            {
                        //                try
                        //                {
                        //                    val = Convert.ChangeType((string)val, typeof(DateTime));
                        //                }
                        //                catch
                        //                {
                        //                }
                        //            }
                        //            if (validator == null)
                        //            {
                        //                validator = new EditorValidatorOptions();
                        //            }
                        //            if (valueRangeSet != true)
                        //            {
                        //                validator.ValueRange = new ValueRangeValidatorRule();
                        //                valueRangeSet = true;
                        //            }
                        //            validator.ValueRange.Max = val;
                        //            model.SetObjectInternal("maxValue", val);
                        //        }
                        //    }
                        //    else if (type.Equals("length"))
                        //    {
                        //        if (key.Equals("min"))
                        //        {
                        //            if (validator == null)
                        //            {
                        //                validator = new EditorValidatorOptions();
                        //            }
                        //            if (lengthRangeSet != true)
                        //            {
                        //                validator.LengthRange = new LengthRangeValidatorRule();
                        //                lengthRangeSet = true;
                        //            }
                        //            validator.LengthRange.Min = (int?)val;
                        //        }
                        //        if (key.Equals("max"))
                        //        {
                        //            if (validator == null)
                        //            {
                        //                validator = new EditorValidatorOptions();
                        //            }
                        //            if (lengthRangeSet != true)
                        //            {
                        //                validator.LengthRange = new LengthRangeValidatorRule();
                        //                lengthRangeSet = true;
                        //            }
                        //            validator.LengthRange.Max = (int?)val;
                        //        }
                        //    }
                        //    else if (type.Equals("regex"))
                        //    {
                        //        if (validator == null)
                        //        {
                        //            validator = new EditorValidatorOptions();
                        //        }
                        //        if (patternSet != true)
                        //        {
                        //            validator.Pattern = new PatternValidatorRule();
                        //            patternSet = true;
                        //        }
                        //        validator.Pattern.Expression = (string)val;
                        //    }
                        //}
                    
                }
            }
            if (validator != null)
            {
                validator.MessageTarget = name;
                model.SetObjectInternal("validatorOptions", validator);
            }
        }
        #endregion
    }
}