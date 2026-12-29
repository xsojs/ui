import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'Placeholder styles use CSS variables for opacity and wave animation contrast. Override them through the style prop or custom CSS.' } },
        { ul: { _: [
            { li: { _: 'Placeholder: --bs-placeholder-opacity-max and --bs-placeholder-opacity-min.' } },
            { li: { _: 'Wave animation: --bs-placeholder-wave-opacity-max and --bs-placeholder-wave-opacity-min.' } },
        ] } },
        { h4: { _: 'Modifiers' } },
        { p: { _: 'Set size to lg, sm, or xs for .placeholder-lg, .placeholder-sm, or .placeholder-xs. Add .placeholder-wave, .placeholder-pulse, or .placeholder-glow to a parent element to animate its Placeholder children. Use width and height props or grid, width, and background utility classes for sizing and color.' } },
    ]);
}

export default com(Css);
