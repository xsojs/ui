import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'Tooltip styles use CSS variables for layout, colors, arrows, opacity, and transitions. Override them with the style prop, custom CSS, or a class scoped with customClass.' } },
        { ul: { _: [
            { li: { _: 'Layout and typography: --bs-tooltip-zindex, --bs-tooltip-max-width, --bs-tooltip-padding-x, --bs-tooltip-padding-y, --bs-tooltip-font-size, and --bs-tooltip-border-radius.' } },
            { li: { _: 'Colors and opacity: --bs-tooltip-color, --bs-tooltip-bg, and --bs-tooltip-opacity.' } },
            { li: { _: 'Arrow: --bs-tooltip-arrow-width and --bs-tooltip-arrow-height.' } },
            { li: { _: 'Transitions: --bs-tooltip-transition-property, --bs-tooltip-transition-duration, and --bs-tooltip-transition-timing.' } },
        ] } },
        { h4: { _: 'Modifiers' } },
        { p: { _: 'Bootstrap adds .tooltip, .tooltip-arrow, and .tooltip-inner, plus placement classes such as .bs-tooltip-top, .bs-tooltip-end, .bs-tooltip-bottom, and .bs-tooltip-start. Set animation to false to render .tooltip-instant without the fade transition. Use customClass to add scoped classes to the tooltip. Forced colors mode adjusts arrow and border rendering, and the transition respects reduced motion preferences.' } },
    ]);
}

export default com(Css);
