import com from '@xso/com';

function Accessibility() {
    this.view(() => [
        { h3: { _: 'Accessibility' } },
        { p: { _: 'Add popovers only to elements that are traditionally keyboard-focusable and interactive, such as links, buttons, or form controls, so keyboard and assistive technology users can reach them.' } },
        { ul: { _: [
            { li: { _: 'Do not rely solely on the hover trigger. Use click, focus, or a combination so keyboard users can show the popover.' } },
            { li: { _: 'For disabled triggers, wrap the disabled control in Popover with tabindex: 0 and trigger: "hover focus". Avoid adding tabindex to unrelated non-interactive elements unless necessary.' } },
            { li: { _: 'Bootstrap sets aria-describedby to connect the trigger to the popover and dismisses it with Escape. For focus-triggered popovers, clicking or focusing outside also hides it.' } },
            { li: { _: 'Avoid excessive content and HTML in popovers. The entire popover content is announced through aria-describedby as one stream.' } },
            { li: { _: 'Popovers do not manage focus order. Avoid interactive controls inside popovers, or use a Dialog instead when users need to interact with complex content.' } },
            { li: { _: 'Inside a Dialog, use a container selector inside the dialog such as ".dialog-body" so focus-trapped users can reach interactive popover content.' } },
        ] } },
    ]);
}

export default com(Accessibility);
