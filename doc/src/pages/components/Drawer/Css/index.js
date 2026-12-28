import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'Drawer styles use CSS variables for placement, sizing, spacing, colors, borders, shadow, transitions, and the native backdrop. Override them through the style prop or custom CSS.' } },
        { ul: { _: [
            { li: { _: 'Layout and sizing: --bs-drawer-inset, --bs-drawer-zindex, --bs-drawer-width, --bs-drawer-height, and --bs-drawer-sheet-width.' } },
            { li: { _: 'Spacing and typography: --bs-drawer-padding-x, --bs-drawer-padding-y, and --bs-drawer-title-line-height.' } },
            { li: { _: 'Colors and borders: --bs-drawer-color, --bs-drawer-bg, --bs-drawer-border-width, --bs-drawer-border-color, --bs-drawer-border-radius, and --bs-drawer-box-shadow.' } },
            { li: { _: 'Transitions: --bs-drawer-transition-property, --bs-drawer-transition-duration, and --bs-drawer-transition-timing.' } },
            { li: { _: 'Backdrop: --bs-drawer-backdrop-bg, --bs-drawer-backdrop-opacity, and --bs-drawer-backdrop-blur.' } },
            { li: { _: 'Internal: --bs-drawer-inline and --bs-drawer-closed-transform are managed by Bootstrap for responsive and animation behavior.' } },
        ] } },
        { h4: { _: 'Modifiers' } },
        { p: { _: 'Drawer adds the matching class for each prop: drawer-start, drawer-end, drawer-top, or drawer-bottom for placement, drawer-fullscreen, drawer-sheet, drawer-translucent, drawer-fit-content, and drawer-instant. Responsive breakpoints replace the base drawer class with variants such as sm:drawer, md:drawer, lg:drawer, xl:drawer, and 2xl:drawer.' } },
    ]);
}

export default com(Css);
