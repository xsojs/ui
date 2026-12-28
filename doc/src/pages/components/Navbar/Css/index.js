import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'Navbar styles use CSS variables for spacing, colors, branding, navigation links, toggler styling, and backgrounds. Override them through the style prop or custom CSS.' } },
        { ul: { _: [
            { li: { _: 'Layout and spacing: --bs-navbar-padding-x, --bs-navbar-padding-y, --bs-navbar-min-height, and --bs-navbar-bg.' } },
            { li: { _: 'Colors: --bs-navbar-color, --bs-navbar-hover-color, --bs-navbar-disabled-color, and --bs-navbar-active-color.' } },
            { li: { _: 'Brand: --bs-navbar-brand-padding-y, --bs-navbar-brand-margin-end, --bs-navbar-brand-font-size, --bs-navbar-brand-font-weight, --bs-navbar-brand-color, and --bs-navbar-brand-hover-color.' } },
            { li: { _: 'Navbar navigation: --bs-navbar-nav-link-padding-x, plus the Nav link variables --bs-nav-gap, --bs-nav-link-gap, --bs-nav-link-padding-x, --bs-nav-link-padding-y, --bs-nav-link-color, --bs-nav-link-border-width, --bs-nav-link-hover-color, --bs-nav-link-hover-bg, --bs-nav-link-active-color, --bs-nav-link-active-bg, and --bs-nav-link-disabled-color.' } },
            { li: { _: 'Toggler: --bs-navbar-toggler-transition, --bs-navbar-toggler-icon-size, and --bs-navbar-toggler-icon.' } },
        ] } },
        { h4: { _: 'Modifiers' } },
        { p: { _: 'Navbar maps expand to .navbar-expand or responsive container-query classes such as sm:navbar-expand, md:navbar-expand, lg:navbar-expand, xl:navbar-expand, and 2xl:navbar-expand. Set translucent for .navbar-translucent and dark or theme for data-bs-theme. Responsive expand classes use Bootstrap’s $navbar-breakpoints Sass map and container queries.' } },
    ]);
}

export default com(Css);
