import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'Button.Close uses CSS variables for size, color, icon mask, and opacity states. Override them with the style prop or custom CSS.' } },
        { ul: { _: [
            { li: { _: 'Size: --bs-btn-close-size.' } },
            { li: { _: 'Color and icon: --bs-btn-close-color and --bs-btn-close-icon.' } },
            { li: { _: 'States: --bs-btn-close-opacity, --bs-btn-close-hover-opacity, --bs-btn-close-focus-opacity, and --bs-btn-close-disabled-opacity.' } },
        ] } },
        { p: { _: 'Use dark or theme to set data-bs-theme and invert the icon color automatically. The icon is painted with mask-image, so it follows the current color.' } },
    ]);
}

export default com(Css);
