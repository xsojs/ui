import com from '@xso/com';

function Accessibility() {
    this.view(() => [
        { h3: { _: 'Accessibility' } },
        { p: { _: 'Use semantic navigation elements and correct ARIA states for static navigation, and reserve tab roles for dynamic tabbed interfaces.' } },
        { ul: { _: [
            { li: { _: 'When Nav is used for page navigation, wrap it in a nav element or set tag to "nav". Do not add role="navigation" to a ul element.' } },
            { li: { _: 'Do not add role="tablist", role="tab", or role="tabpanel" to visually styled tabs used for navigation. Use those roles only with the Bootstrap Tab plugin for dynamic tabbed interfaces.' } },
            { li: { _: 'Set active and ariaCurrent on the current nav link or button. Use "page" for the current page or true for the current item in a set. Tab plugin panes use aria-selected instead.' } },
            { li: { _: 'Set disabled on links and buttons. Links receive aria-disabled="true", and buttons use the native disabled attribute.' } },
            { li: { _: 'Provide an accessible name with ariaLabel for links or buttons that contain only an icon.' } },
        ] } },
    ]);
}

export default com(Accessibility);
