using Microsoft.AspNetCore.Razor.TagHelpers;
using System;
using System.Threading.Tasks;

namespace Infragistics.Web.Mvc.TagHelpers.RadialMenu
{
    [HtmlTargetElement(Constants.RadialMenuItemTagHelper.ElementName,
        ParentTag = Constants.ItemsTagHelper.ElementName)]
    [RestrictChildren(Constants.ItemsTagHelper.ElementName)]
    public class RadialMenuItemTagHelper : RadialMenuItemModel
    {
        private string _closed;

        /// <summary>
        /// Event that occurs when one navigates back to the item after viewing the child items.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to radial menu widget.<br></br>
        /// Use ui.item to obtain reference to the item.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.RadialMenuItemTagHelper.ClosedEventAttributeName)]
        public string Closed
        {
            get
            {
                return _closed;
            }
            set
            {
                _closed = value;
                ClientEvents.Add(RadialMenuItemClientEvents.Closed, _closed);
            }
        }

        private string _opened;

        /// <summary>
        /// Event that occurs when one navigates to the view the child items..<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to radial menu widget.<br></br>
        /// Use ui.item to obtain reference to the item.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.RadialMenuItemTagHelper.OpenedEventAttributeName)]
        public string Opened
        {
            get
            {
                return _opened;
            }
            set
            {
                _opened = value;
                ClientEvents.Add(RadialMenuItemClientEvents.Opened, _opened);
            }
        }

        private string _click;

        /// <summary>
        /// Event that occurs when the item area is clicked.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to radial menu widget.<br></br>
        /// Use ui.item to obtain reference to the item.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.RadialMenuItemTagHelper.ClickEventAttributeName)]
        public string Click
        {
            get
            {
                return _click;
            }
            set
            {
                _click = value;
                ClientEvents.Add(RadialMenuItemClientEvents.Click, _click);
            }
        }

        private string _checked;

        /// <summary>
        /// Event that occurs when the isChecked of the radial item is changed to true.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to radial menu widget.<br></br>
        /// Use ui.item to obtain reference to the item.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.RadialMenuItemTagHelper.CheckedEventAttributeName)]
        public string Checked
        {
            get
            {
                return _checked;
            }
            set
            {
                _checked = value;
                ClientEvents.Add(RadialMenuItemClientEvents.Checked, _checked);
            }
        }

        private string _unchecked;

        /// <summary>
        /// Event that occurs when the isChecked of the radial item is changed to false.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to radial menu widget.<br></br>
        /// Use ui.item to obtain reference to the item.<br></br>
        /// </summary>
        [HtmlAttributeName(Constants.RadialMenuItemTagHelper.UncheckedEventAttributeName)]
        public string Unchecked
        {
            get
            {
                return _unchecked;
            }
            set
            {
                _unchecked = value;
                ClientEvents.Add(RadialMenuItemClientEvents.Unchecked, _unchecked);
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
