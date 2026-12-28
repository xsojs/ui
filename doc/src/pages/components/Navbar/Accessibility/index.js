import com from '@xso/com';

function Accessibility() {
    this.view(() => [
        { h3: { _: 'Accessibility' } },
        { p: { _: 'Use semantic navigation landmarks, clear toggler labels, and correct current-item attributes for accessible navbars.' } },
        { ul: { _: [
            { li: { _: 'Navbar renders a nav element by default. If you set tag to a generic element such as div, set role to "navigation" so it is announced as a navigation landmark.' } },
            { li: { _: 'Navbar.Toggler sets aria-label to "Toggle navigation" by default and derives aria-controls from a target selector such as "#navbarDrawer". Override label or controls when needed.' } },
            { li: { _: 'Set active and ariaCurrent on the current Nav.Link. Use "page" for the current page or true for the current item in a set.' } },
            { li: { _: 'Use Drawer.Header, Drawer.Title, and Button.Close inside responsive drawers so the mobile menu has a labelled heading and a visible close control.' } },
            { li: { _: 'Menus inside navbars use the Menu plugin for keyboard interaction, focus handling, and ARIA state.' } },
            { li: { _: 'For external content drawers, Navbar.Toggler adds aria-controls. Consider moving focus programmatically to the opened content for keyboard and assistive technology users.' } },
        ] } },
    ]);
}

export default com(Accessibility);
