using System;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc.TagHelpers.Dialog
{
    [HtmlTargetElement(Constants.DialogTagHelper.ElementName)]
    public class DialogTagHelper : DialogModel
    {
        public DialogTagHelper(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {

        }

        private string _stateChanging;

        /// <summary>
		/// Event which is raised before state of dialog was changed.<br></br>
		/// Return false in order to cancel action.<br></br>
		/// Function takes arguments "evt" and "ui".<br></br>
		/// Use evt to obtain browser event. That parameter can be null if state was modified from codes.<br></br>
		/// Use ui.owner to obtain reference to igDialog.<br></br>
		/// Use ui.button to obtain name of button, which triggered event. Note: if state was modified from codes, then "button" is undefined.<br></br>
		/// Use ui.oldState to obtain old state of dialog, which can be one of following: "opened", "minimized", "maximized", "closed".<br></br>
		/// Use ui.oldPinned to obtain boolean value of old pin state of dialog.<br></br>
		/// Use ui.action to obtain name of action. That can be one of the following:<br></br>
		/// "open" - request to open dialog<br></br>
		/// "close" - request to close dialog<br></br>
		/// "minimize" - request to minimize dialog<br></br>
		/// "maximize" - request to maximize dialog<br></br>
		/// "restore" - request to restore dialog from minimized or maximized state<br></br>
		/// "pin" - request to pin dialog<br></br>
		/// "unpin" - request to unpin dialog
		/// </summary>
        [HtmlAttributeName(Constants.DialogTagHelper.StateChangingEventAttributeName)]
        public string StateChanging
        {
            get { return _stateChanging; }
            set
            {
                _stateChanging = value;
                ClientEvents.Add(DialogClientEvents.StateChanging, _stateChanging);
            }
        }

        private string _stateChanged;

        /// <summary>
		/// Event which is raised after state of dialog was changed.<br></br>
		/// Function takes arguments "evt" and "ui".<br></br>
		/// Use evt to obtain browser event. That parameter can be null if state was modified from codes.<br></br>
		/// Use ui.owner to obtain reference to igDialog.<br></br>
		/// Use ui.button to obtain name of button, which triggered event. Note: if state was modified from codes, then "button" is undefined.<br></br>
		/// Use ui.oldState to obtain old state of dialog, which can be one of following: "opened", "minimized", "maximized", "closed".<br></br>
		/// Use ui.oldPinned to obtain boolean value of old pin state of dialog.<br></br>
		/// Use ui.action to obtain name of action. That can be one of the following:<br></br>
		/// "open" - dialog was opened. Note: event is raised before possible "openAnimation" started.<br></br>
		/// "close" - dialog was closed. Note: event is raised before possible "closeAnimation" started.<br></br>
		/// "minimize" - dialog was minimized<br></br>
		/// "maximize" - dialog was maximized<br></br>
		/// "restore" - dialog was restored from minimized or maximized state<br></br>
		/// "pin" - dialog was pinned<br></br>
		/// "unpin" - dialog was unpinned
		/// </summary>
        [HtmlAttributeName(Constants.DialogTagHelper.StateChangedEventAttributeName)]
        public string StateChanged
        {
            get { return _stateChanged; }
            set
            {
                _stateChanged = value;
                ClientEvents.Add(DialogClientEvents.StateChanging, _stateChanged);
            }
        }

        private string _animationEnded;

        /// <summary>
		/// Event which is raised after end animation when dialod was closed or opened.<br></br>
		/// Function takes arguments "evt" and "ui".<br></br>
		/// Use ui.owner to obtain reference to igDialog.<br></br>
		/// Use ui.action to obtain name of action, which triggered animation.<br></br>
		/// "open" - dialog was opened<br></br>
		/// "close" - dialog was closed
		/// </summary>
        [HtmlAttributeName(Constants.DialogTagHelper.AnimationEventEndedAttributeName)]
        public string AnimationEnded
        {
            get { return _animationEnded; }
            set
            {
                _animationEnded = value;
                ClientEvents.Add(DialogClientEvents.AnimationEnded, _animationEnded);
            }
        }

        private string _focus;

        /// <summary>
		/// Event which is raised when dialog or its content gets focus.<br></br>
		/// Function takes arguments "evt" and "ui".<br></br>
		/// Use evt to obtain browser event.<br></br>
		/// Use ui.owner to obtain reference to igDialog.
		/// </summary>
        [HtmlAttributeName(Constants.DialogTagHelper.FocusEventAttributeName)]
        public string Focus
        {
            get { return _focus; }
            set
            {
                _focus = value;
                ClientEvents.Add(DialogClientEvents.Focus, _focus);
            }
        }

        private string _blur;

        /// <summary>
		/// Event which is raised when dialog or its content loses focus.<br></br>
		/// Function takes arguments "evt" and "ui".<br></br>
		/// Use evt to obtain browser event.<br></br>
		/// Use ui.owner to obtain reference to igDialog.
		/// </summary>
        [HtmlAttributeName(Constants.DialogTagHelper.BlurEventAttributeName)]
        public string Blur
        {
            get { return _blur; }
            set
            {
                _blur = value;
                ClientEvents.Add(DialogClientEvents.Blur, _blur);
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

            this.ContextualizeViewContext();

            var content = await output.GetChildContentAsync();
            this.ContentHTML = content.GetContent();

                        this.HtmlAttributes = this.GetCustomAttributes(output);

            var renderer = new DialogRenderer(this.HtmlHelper, this);

            output.TagName = string.Empty;
            output.Content.AppendHtml(renderer.Render());
        }
    }
}
