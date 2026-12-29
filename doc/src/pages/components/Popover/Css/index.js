import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'Popover styles use CSS variables for layout, colors, borders, shadow, header and body spacing, arrows, and transitions. Override them with the style prop, custom CSS, or a class scoped with customClass.' } },
        { ul: { _: [
            { li: { _: 'Layout and typography: --bs-popover-zindex, --bs-popover-max-width, --bs-popover-font-size, --bs-popover-bg, --bs-popover-border-width, --bs-popover-border-color, --bs-popover-border-radius, --bs-popover-inner-border-radius, and --bs-popover-box-shadow.' } },
            { li: { _: 'Header: --bs-popover-header-padding-x, --bs-popover-header-padding-y, --bs-popover-header-font-size, --bs-popover-header-color, and --bs-popover-header-bg.' } },
            { li: { _: 'Body: --bs-popover-body-padding-x, --bs-popover-body-padding-y, and --bs-popover-body-color.' } },
            { li: { _: 'Arrow: --bs-popover-arrow-width, --bs-popover-arrow-height, and --bs-popover-arrow-border.' } },
            { li: { _: 'Transitions: --bs-popover-transition-property, --bs-popover-transition-duration, and --bs-popover-transition-timing.' } },
        ] } },
        { h4: { _: 'Modifiers' } },
        { p: { _: 'Bootstrap adds .popover, .popover-header, .popover-body, and .popover-arrow, plus placement classes such as .bs-popover-top, .bs-popover-end, .bs-popover-bottom, and .bs-popover-start. Set animation to false to render .popover-instant without the fade transition. Use customClass to add scoped classes to the popover.' } },
    ]);
}

export default com(Css);
