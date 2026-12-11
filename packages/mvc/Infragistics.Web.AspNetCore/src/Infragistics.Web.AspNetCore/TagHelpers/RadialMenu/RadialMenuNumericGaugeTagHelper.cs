using Microsoft.AspNetCore.Razor.TagHelpers;
using System;

namespace Infragistics.Web.Mvc.TagHelpers.RadialMenu
{
    [HtmlTargetElement(Constants.RadialMenuNumericGaugeTagHelper.ElementName,
        ParentTag = Constants.ItemsTagHelper.ElementName,
        TagStructure = TagStructure.WithoutEndTag)]
    public class RadialMenuNumericGaugeTagHelper : RadialMenuNumericGaugeModel
    {
        private string _valueChanged;

        /// <summary>
        /// Event that occurs when the Value property is changed.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to radial menu widget.<br></br>
        /// Use ui.oldValue to obtain the previous value.<br></br>
        /// Use ui.newValue to obtain the new value.<br></br>
        /// Use ui.item to obtain reference to the item.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.RadialMenuNumericGaugeTagHelper.ValueChangedAttributeName)]
        public string ValueChanged
        {
            get
            {
                return _valueChanged;
            }
            set
            {
                _valueChanged = value;
                ClientEvents.Add(RadialMenuNumericGaugeClientEvents.ValueChanged, _valueChanged);
            }
        }

        private string _pendingValueChanged;

        /// <summary>
        /// Event that occurs when the PendingValue property is changed.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to radial menu widget.<br></br>
        /// Use ui.oldValue to obtain the previous value.<br></br>
        /// Use ui.newValue to obtain the new value.<br></br>
        /// Use ui.item to obtain reference to the item.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.RadialMenuNumericGaugeTagHelper.PendingValueChangedAttributeName)]
        public string PendingValueChanged
        {
            get
            {
                return _pendingValueChanged;
            }
            set
            {
                _pendingValueChanged = value;
                ClientEvents.Add(RadialMenuNumericGaugeClientEvents.PendingValueChanged, _pendingValueChanged);
            }
        }

        public override void Process(TagHelperContext context, TagHelperOutput output)
        {
            if (context == null)
            {
                throw new ArgumentNullException(nameof(context));
            }

            if (output == null)
            {
                throw new ArgumentNullException(nameof(output));
            }

            context.Items.Get<RadialMenuTagHelper>().Items.Add(this);
            output.SuppressOutput();
        }
    }
}
