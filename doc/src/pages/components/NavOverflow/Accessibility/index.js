import com from '@xso/com';

function Accessibility() {
    this.view(() => [
        { h3: { _: 'Accessibility' } },
        { p: { _: 'Nav.Overflow preserves the semantics and states of navigation items while they move between the nav and the overflow menu.' } },
        { ul: { _: [
            { li: { _: 'The generated overflow toggle is a button with data-bs-toggle="menu". The Menu plugin keeps aria-expanded in sync.' } },
            { li: { _: 'An icon-only toggle (moreText set to false or an empty string) receives aria-label="More". Provide a clear accessible name on custom toggle markup.' } },
            { li: { _: 'Active and disabled states are carried into the overflow menu, and kept items remain visible and focusable in the nav.' } },
            { li: { _: 'Nav items that host a Menu keep their menu in the overflow menu as a submenu with proper ARIA attributes.' } },
            { li: { _: 'Use Nav.Overflow around semantic Nav markup. For page navigation, prefer Nav with tag: "nav" or wrap Nav in a nav element.' } },
        ] } },
    ]);
}

export default com(Accessibility);
