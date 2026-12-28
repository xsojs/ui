import com from '@xso/com';

function Accessibility() {
    this.view(() => [
        { h3: { _: 'Accessibility' } },
        { p: { _: 'Give every drawer an accessible name. Set ariaLabelledBy to the id of its visible Drawer.Title, or use ariaLabel when there is no visible title, and keep a visible close button in the header.' } },
        { ul: { _: [
            { li: { _: 'Modal drawers trap focus inside the drawer and return focus to the trigger when closed.' } },
            { li: { _: 'Non-modal drawers (scroll: true with backdrop: false) do not trap focus or make the rest of the page inert.' } },
            { li: { _: 'On touch devices, users can swipe the header or panel toward the drawer’s placement edge to dismiss it.' } },
            { li: { _: 'Use keyboard: false only when Escape should not close the drawer, and provide another clear way to close it.' } },
        ] } },
    ]);
}

export default com(Accessibility);
