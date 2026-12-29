import com from '@xso/com';

function Accessibility() {
    this.view(() => [
        { h3: { _: 'Accessibility' } },
        { p: { _: 'Add tooltips only to elements that are traditionally keyboard-focusable and interactive, such as links, buttons, or form controls, so keyboard and assistive technology users can reach them.' } },
        { ul: { _: [
            { li: { _: 'Do not rely solely on hover. The default trigger is "hover focus", so keyboard users can show tooltips by focusing interactive triggers.' } },
            { li: { _: 'For disabled triggers, wrap the disabled control in Tooltip with tabindex: 0 and trigger: "hover focus". Avoid adding tabindex to unrelated non-interactive elements unless necessary.' } },
            { li: { _: 'Bootstrap sets aria-describedby to connect the trigger to the tooltip. A shown tooltip can be dismissed with Escape and stays open while the pointer moves onto the tip, supporting interactive content and WCAG 1.4.13.' } },
            { li: { _: 'Tooltip content should be brief and supplemental. Do not use tooltips as the only way to present information users may need to act on or review later.' } },
            { li: { _: 'Use html only with trusted content. Content is sanitized by default; prefer plain text for user-generated content.' } },
            { li: { _: 'Tooltips on hidden elements do not show, and tooltips must be hidden before their trigger is removed from the DOM.' } },
            { li: { _: 'When multiple lines in a link are wrapped, tooltips are centered. Use white-space: nowrap on short links when needed.' } },
        ] } },
    ]);
}

export default com(Accessibility);
