import com from '@xso/com';

function HowItWorks() {
    this.view(() => [
        { h3: { _: 'How it works' } },
        { p: { _: 'Navbar renders the Bootstrap .navbar wrapper and exposes subcomponents for branding, navigation, togglers, and text. Combine it with Drawer for responsive mobile navigation, Menu for dropdowns, and existing layout and form components.' } },
        { ul: { _: [
            { li: { _: 'Set expand to true for an always-expanded navbar, false for a navbar that always uses the drawer, or a breakpoint name such as "md" for responsive expansion at container widths above that breakpoint.' } },
            { li: { _: 'Navbar and its contents are fluid by default. Place Container inside Navbar to limit horizontal width.' } },
            { li: { _: 'Use Navbar.Brand, Navbar.Nav, Navbar.Toggler, Navbar.TogglerIcon, and Navbar.Text for built-in navbar content types.' } },
            { li: { _: 'Use Drawer as the responsive menu target for Navbar.Toggler. Above the expand breakpoint, Bootstrap styles the Drawer inline inside the navbar.' } },
            { li: { _: 'Set dark or theme to apply data-bs-theme, set translucent for a blurred background, and use class with utilities for spacing, flex alignment, backgrounds, and placement.' } },
            { li: { _: 'Navbar has no JavaScript plugin of its own. Responsive drawers use the Drawer plugin, menus use the Menu plugin, and the toggler dispatches the configured Bootstrap toggle.' } },
        ] } },
    ]);
}

export default com(HowItWorks);
