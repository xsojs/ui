import com from '@xso/com';

function HowItWorks() {
    this.view(() => [
        { h3: { _: 'How it works' } },
        { p: { _: 'Popover wraps its trigger content, renders the data-bs-toggle="popover" attribute, and initializes a Bootstrap Popover instance from props. Bootstrap uses Floating UI for positioning and creates the popover element from a template when shown.' } },
        { ul: { _: [
            { li: { _: 'Set title and content to provide the popover header and body. Zero-length title and content values never show a popover.' } },
            { li: { _: 'Set placement to top, right, bottom, or left, or use responsive values such as top md:right lg:bottom.' } },
            { li: { _: 'Set trigger to click, hover, focus, manual, or a space-separated combination. The default is click.' } },
            { li: { _: 'Set container to "body" or another selector when parent styles interfere with positioning. For popovers inside a Dialog, use a container inside the dialog such as .dialog-body.' } },
            { li: { _: 'Use html with trusted content, or customClass to scope custom CSS variable overrides for the popover.' } },
            { li: { _: 'For disabled triggers, wrap a disabled Button in Popover with tabindex: 0 and trigger: "hover focus" so the wrapper can receive interaction.' } },
            { li: { _: 'Popover disposes its Bootstrap instance when unmounted. The plugin requires Floating UI, which is included in the Bootstrap bundle.' } },
        ] } },
    ]);
}

export default com(HowItWorks);
