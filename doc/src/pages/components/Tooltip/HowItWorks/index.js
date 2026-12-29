import com from '@xso/com';

function HowItWorks() {
    this.view(() => [
        { h3: { _: 'How it works' } },
        { p: { _: 'Tooltip wraps its trigger content, renders data-bs-toggle="tooltip", and initializes a Bootstrap Tooltip instance from props. Bootstrap uses Floating UI for positioning and creates tooltip markup on demand.' } },
        { ul: { _: [
            { li: { _: 'Set title to the tooltip text, or to an element or function. Tooltips with zero-length titles never display.' } },
            { li: { _: 'Set placement to top, right, bottom, or left, or use responsive values such as top md:right lg:bottom. The default is top.' } },
            { li: { _: 'Set trigger to hover, focus, click, manual, or a space-separated combination. The default is "hover focus", which supports keyboard focus.' } },
            { li: { _: 'Set html to true with trusted content, or use customClass to scope custom CSS variable overrides for the tooltip.' } },
            { li: { _: 'Set container to "body" or another selector when parent styles interfere with positioning. Tooltips inside a Dialog should use a container inside the dialog such as .dialog-body.' } },
            { li: { _: 'Bootstrap automatically initializes tooltips with data-bs-toggle="tooltip". Tooltip handles instance initialization and disposal for components.' } },
            { li: { _: 'For disabled triggers, wrap the disabled control in Tooltip with tabindex: 0 and trigger: "hover focus". Tooltips on hidden elements will not show.' } },
            { li: { _: 'Tooltips require Floating UI, which is included in the Bootstrap bundle. Pass animation: false to skip the fade transition.' } },
        ] } },
    ]);
}

export default com(HowItWorks);
