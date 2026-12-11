#region using
using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq.Expressions;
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
		internal static object AdjustForDataAnnotations(HtmlHelper helper, ModelBase model, string name, bool editor, bool number, bool date, ModelMetadata metadata)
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
				metadata = ModelMetadata.FromStringExpression(name, helper.ViewData);
			IEnumerable<ModelValidator> validators = (metadata == null) ? null : ModelValidatorProviders.Providers.GetValidators(metadata, helper.ViewContext);
			if (validators != null)
				FixValidation(validators, model, name, editor, number, date);
			return retValue;
		}
		#endregion

		#region FixValidation
		private static void FixValidation(IEnumerable<ModelValidator> validators, ModelBase model, string name, bool editor, bool number, bool date)
		{
			EditorValidatorOptions validator = null;
			string message, type;
			bool valueRangeSet = false, lengthRangeSet = false, patternSet = false, equalToSet = false;
			foreach (ModelValidator v in validators)
			{
				IEnumerable<ModelClientValidationRule> rules = v.GetClientValidationRules();
				foreach (ModelClientValidationRule rule in rules)
				{
					type = rule.ValidationType;
					message = rule.ErrorMessage;
					bool pairs = false;
					if (type.Equals("required"))
					{
						if (validator == null)
							validator = new EditorValidatorOptions();
                        validator.Required = new ValidatorRule(message);
					}
					else if (type.Equals("email"))
					{
						if (validator == null)
							validator = new EditorValidatorOptions();
						validator.Email = new ValidatorRule(message);
					}
					else if (type.Equals("creditcard"))
					{
						if (validator == null)
							validator = new EditorValidatorOptions();
						validator.CreditCard = new ValidatorRule(message);
					}
					else if (type.Equals("range"))
					{
						if (validator == null)
                            validator = new EditorValidatorOptions();
                        if (!string.IsNullOrEmpty(message))
                        {
                            validator.ValueRange = new ValueRangeValidatorRule(null, null, message);
                            valueRangeSet = true;
                        }
						pairs = true;
					}
					else if (type.Equals("length"))
					{
						if (validator == null)
                            validator = new EditorValidatorOptions();
                        if (!string.IsNullOrEmpty(message))
                        { 
                            validator.LengthRange = new LengthRangeValidatorRule(null, null, message);
                            lengthRangeSet = true;
                        }
						pairs = true;
					}
					else if (type.Equals("regex"))
					{
						if (validator == null)
							validator = new EditorValidatorOptions();
                        if (!string.IsNullOrEmpty(message))
                        {
                            validator.Pattern = new PatternValidatorRule(null, message);
                            patternSet = true;
                        }

						pairs = true;
					}
					else if (type.Equals("equalto"))
					{
						if (validator == null)
							validator = new EditorValidatorOptions();
						if (!string.IsNullOrEmpty(message))
						{
							validator.EqualTo = new EqualToValidatorRule(null, message);
							equalToSet = true;
						}
						pairs = true;
					}

					if (pairs)
					{
						foreach (KeyValuePair<string, object> pair in rule.ValidationParameters)
						{
							string key = pair.Key;
							object val = pair.Value;
							if (type.Equals("range"))
							{
								if (key.Equals("min"))
								{
									if (number && val is string)
									{
										try
										{
											val = Convert.ChangeType((string)val, typeof(double));
										}
										catch
										{
										}
									}
									if (date && val is string)
									{
										try
										{
											val = Convert.ChangeType((string)val, typeof(DateTime));
										}
										catch
										{
										}
									}
                                    if (validator == null)
                                    {
                                        validator = new EditorValidatorOptions();
                                    }
                                    if (valueRangeSet != true)
                                    {
                                        validator.ValueRange = new ValueRangeValidatorRule();
                                        valueRangeSet = true;
                                    }
                                    validator.ValueRange.Min = val;
                                    model.SetObjectInternal("minValue", val);
								}
								else if (key.Equals("max"))
								{
									if (number && val is string)
									{
										try
										{
											val = Convert.ChangeType((string)val, typeof(double));
										}
										catch
										{
										}
									}
									if (date && val is string)
									{
										try
										{
											val = Convert.ChangeType((string)val, typeof(DateTime));
										}
										catch
										{
										}
									}
                                    if (validator == null)
                                    {
                                        validator = new EditorValidatorOptions();
                                    }
                                    if (valueRangeSet != true)
                                    {
                                        validator.ValueRange = new ValueRangeValidatorRule();
                                        valueRangeSet = true;
                                    }
                                    validator.ValueRange.Max = val;
                                    model.SetObjectInternal("maxValue", val);
								}
							}
							else if (type.Equals("length"))
							{
                                if (key.Equals("min"))
                                {
                                    if (validator == null)
                                    {
                                        validator = new EditorValidatorOptions();
                                    }
                                    if (lengthRangeSet != true)
                                    {
                                        validator.LengthRange = new LengthRangeValidatorRule();
                                        lengthRangeSet = true;
                                    }
                                    validator.LengthRange.Min = (int?)val;
                                }
								if (key.Equals("max"))
								{
                                    if (validator == null)
                                    {
                                        validator = new EditorValidatorOptions();
                                    }
                                    if (lengthRangeSet != true)
                                    {
                                        validator.LengthRange = new LengthRangeValidatorRule();
                                        lengthRangeSet = true;
                                    }
                                    validator.LengthRange.Max = (int?)val;
								}
							}
                            else if (type.Equals("regex"))
                            {
                                if (validator == null)
                                {
                                    validator = new EditorValidatorOptions();
                                }
                                if (patternSet != true)
                                {
                                    validator.Pattern = new PatternValidatorRule();
                                    patternSet = true;
                                }
                                validator.Pattern.Expression = (string)val;
                            }
							else if (type.Equals("equalto"))
							{
								if (validator == null)
								{
									validator = new EditorValidatorOptions();
								}
								if (equalToSet != true)
								{
									validator.EqualTo = new EqualToValidatorRule();
									equalToSet = true;
								}

								// Input name must be stripped of prefix and combined with model one:
								// (what jQuery validate unobtrusive does on the client-side)
								string target = (string)val;
								if (target.StartsWith("*."))
								{
									target = target.Replace("*.", name.Substring(0, name.LastIndexOf(".") + 1) );
								}
								validator.EqualTo.Selector = ":input[name='" + target + "']";
							}
						}
					}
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