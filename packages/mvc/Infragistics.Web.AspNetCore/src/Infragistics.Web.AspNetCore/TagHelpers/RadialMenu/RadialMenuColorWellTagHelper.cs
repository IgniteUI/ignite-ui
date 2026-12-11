using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.RadialMenu
{
    [HtmlTargetElement(Constants.RadialMenuColorWellTagHelper.ElementName,
        ParentTag = Constants.ItemsTagHelper.ElementName)]
    [RestrictChildren(Constants.ItemsTagHelper.ElementName)]
    public class RadialMenuColorWellTagHelper : RadialMenuColorWellModel
    {
        private string _checked;

        /// <summary>
        /// Event that occurs when the isChecked of the radial item is changed to true.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to radial menu widget.<br></br>
        /// Use ui.item to obtain reference to the item.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.RadialMenuColorItemTagHelper.CheckedEventAttributeName)]
        public string Checked
        {
            get
            {
                return _checked;
            }
            set
            {
                _checked = value;
                ClientEvents.Add(RadialMenuColorWellClientEvents.Checked, _checked);
            }
        }

        private string _click;

        /// <summary>
        /// Event that occurs when the item area is clicked.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to radial menu widget.<br></br>
        /// Use ui.item to obtain reference to the item.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.RadialMenuColorItemTagHelper.ClickEventAttributeName)]
        public string Click
        {
            get
            {
                return _click;
            }
            set
            {
                _click = value;
                ClientEvents.Add(RadialMenuColorWellClientEvents.Click, _click);
            }
        }

        private string _closed;

        /// <summary>
        /// Event that occurs when one navigates back to the item after viewing the child items.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to radial menu widget.<br></br>
        /// Use ui.item to obtain reference to the item.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.RadialMenuColorItemTagHelper.ClosedEventAttributeName)]
        public string Closed
        {
            get
            {
                return _closed;
            }
            set
            {
                _closed = value;
                ClientEvents.Add(RadialMenuColorWellClientEvents.Closed, _closed);
            }
        }

        private string _colorChanged;

        /// <summary>
        /// Event that occurs when the Color property is changed.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to radial menu widget.<br></br>
        /// Use ui.oldValue to obtain the previous value.<br></br>
        /// Use ui.newValue to obtain the new value.<br></br>
        /// Use ui.item to obtain reference to the item.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.RadialMenuColorItemTagHelper.ColorChangedEventAttributeName)]
        public string ColorChanged
        {
            get
            {
                return _colorChanged;
            }
            set
            {
                _colorChanged = value;
                ClientEvents.Add(RadialMenuColorWellClientEvents.ColorChanged, _colorChanged);
            }
        }

        private string _opened;

        /// <summary>
        /// Event that occurs when one navigates to the view the child items..<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to radial menu widget.<br></br>
        /// Use ui.item to obtain reference to the item.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.RadialMenuColorItemTagHelper.OpenedEventAttributeName)]
        public string Opened
        {
            get
            {
                return _opened;
            }
            set
            {
                _opened = value;
                ClientEvents.Add(RadialMenuColorWellClientEvents.Opened, _opened);
            }
        }

        private string _unchecked;

        /// <summary>
        /// Event that occurs when the isChecked of the radial item is changed to false.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to radial menu widget.<br></br>
        /// Use ui.item to obtain reference to the item.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.RadialMenuColorItemTagHelper.UncheckedEventAttributeName)]
        public string Unchecked
        {
            get
            {
                return _unchecked;
            }
            set
            {
                _unchecked = value;
                ClientEvents.Add(RadialMenuColorWellClientEvents.Unchecked, _unchecked);
            }
        }

        public override async Task ProcessAsync(TagHelperContext context, TagHelperOutput output)
        {
            if (context == null)
            {
                throw new ArgumentNullException(nameof(context));
            }

            if (output == null)
            {
                throw new ArgumentNullException(nameof(output));
            }

            if (!context.Items.ContainsKey(typeof(RadialMenuItemModel)))
            {
                context.Items.Get<RadialMenuTagHelper>().Items.Add(this);
                context.Items.Add<RadialMenuItemModel>(this);
                await output.GetChildContentAsync();
                output.SuppressOutput();

                return;
            }

            context.Items.Get<RadialMenuItemModel>().Items.Add(this);
            context.Items[typeof(RadialMenuItemModel)] = this;
            await output.GetChildContentAsync();

            output.SuppressOutput();
        }
    }
}
