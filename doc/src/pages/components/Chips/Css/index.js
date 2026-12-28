import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'Chips use CSS variables for size, spacing, colors, and interactive states. Set them through the style prop or custom CSS.' } },
        { ul: { _: [
            { li: { _: 'Layout: --bs-chip-height, --bs-chip-padding-x, --bs-chip-gap, and --bs-chip-border-radius.' } },
            { li: { _: 'Content: --bs-chip-img-size, --bs-chip-icon-size, --bs-chip-dismiss-size, --bs-chip-dismiss-opacity, and --bs-chip-dismiss-hover-opacity.' } },
            { li: { _: 'Colors: --bs-chip-color, --bs-chip-bg, --bs-chip-border-color, --bs-chip-selected-color, --bs-chip-selected-bg, and --bs-chip-selected-border-color.' } },
        ] } },
        { p: { _: 'Theme props add .theme-* classes, active adds .active, and disabled adds .disabled or the disabled attribute. Chips are subtle by default so the active state stands out.' } },
    ]);
}

export default com(Css);
