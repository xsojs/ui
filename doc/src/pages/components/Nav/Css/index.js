import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'Nav styles use CSS variables for spacing, link states, tabs, pills, underline, and tab pane transitions. Override them through the style prop or custom CSS.' } },
        { ul: { _: [
            { li: { _: 'Base nav: --bs-nav-gap, --bs-nav-link-gap, --bs-nav-link-align, --bs-nav-link-justify, --bs-nav-link-padding-x, --bs-nav-link-padding-y, --bs-nav-link-color, --bs-nav-link-hover-color, --bs-nav-link-hover-bg, --bs-nav-link-active-color, --bs-nav-link-active-bg, --bs-nav-link-disabled-color, --bs-nav-link-border-width, --bs-nav-link-transition-property, --bs-nav-link-transition-duration, and --bs-nav-link-transition-timing.' } },
            { li: { _: 'Tabs: --bs-nav-tabs-border-width, --bs-nav-tabs-border-color, --bs-nav-tabs-border-radius, --bs-nav-tabs-link-hover-border-color, --bs-nav-tabs-link-active-color, --bs-nav-tabs-link-active-bg, and --bs-nav-tabs-link-active-border-color.' } },
            { li: { _: 'Pills: --bs-nav-pills-bg, --bs-nav-pills-padding, --bs-nav-pills-border-radius, --bs-nav-pills-link-active-color, --bs-nav-pills-link-active-bg, and --bs-nav-pills-link-border-radius.' } },
            { li: { _: 'Underline: --bs-nav-underline-border-width and --bs-nav-underline-link-active-color, plus shared --bs-nav-gap and --bs-nav-link-active-bg overrides.' } },
            { li: { _: 'Tab panes: --bs-tab-pane-transition-property, --bs-tab-pane-transition-duration, and --bs-tab-pane-transition-timing.' } },
        ] } },
        { h4: { _: 'Modifiers' } },
        { p: { _: 'Nav maps props to .nav-tabs, .nav-pills, .nav-pills-vertical, .nav-underline, .nav-fill, .nav-justified, and .flex-column. Set bar for .navbar-nav alongside .nav and scroll for .navbar-nav-scroll. Nav.Link and Nav.Button map to .nav-link with .active and .disabled states. Nav.Item keep adds .nav-overflow-keep and overflow adds .nav-overflow-item for Nav.Overflow.' } },
    ]);
}

export default com(Css);
