import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'Spinner styles use CSS variables for dimensions, border width, animation timing, and animation name. Override them through the style prop or custom CSS.' } },
        { ul: { _: [
            { li: { _: 'Border spinner: --bs-spinner-width, --bs-spinner-height, --bs-spinner-border-width, --bs-spinner-animation-speed, --bs-spinner-animation-timing-function, and --bs-spinner-animation-name.' } },
            { li: { _: 'Grow spinner: --bs-spinner-width, --bs-spinner-height, --bs-spinner-animation-speed, --bs-spinner-animation-timing-function, and --bs-spinner-animation-name.' } },
        ] } },
        { h4: { _: 'Modifiers' } },
        { p: { _: 'Spinner maps type and grow to .spinner-border or .spinner-grow, size sm to .spinner-sm, and theme to an .fg-* text color utility. Add .spinner-rotate to a custom SVG Icon to rotate it. Bootstrap provides the spinner-border and spinner-grow keyframes and slows animations to 1.5s under prefers-reduced-motion.' } },
    ]);
}

export default com(Css);
