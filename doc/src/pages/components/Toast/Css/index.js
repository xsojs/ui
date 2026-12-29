import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'Toast styles use CSS variables for sizing, colors, borders, shadows, spacing, and transition timing. Override them through the style prop, a custom class, or custom CSS.' } },
        { ul: { _: [
            { li: { _: 'Layout and spacing: --bs-toast-zindex, --bs-toast-padding-x, --bs-toast-padding-y, --bs-toast-spacing, --bs-toast-max-width, --bs-toast-font-size, --bs-toast-border-width, --bs-toast-border-radius, and --bs-toast-box-shadow.' } },
            { li: { _: 'Colors: --bs-toast-color, --bs-toast-bg, --bs-toast-border-color, --bs-toast-header-color, --bs-toast-header-bg, and --bs-toast-header-border-color.' } },
            { li: { _: 'Transition: --bs-toast-transition-property, --bs-toast-transition-duration, and --bs-toast-transition-timing.' } },
        ] } },
        { h4: { _: 'Classes' } },
        { p: { _: 'Toast renders .toast, Toast.Header renders .toast-header, Toast.Body renders .toast-body, and Toast.Container renders .toast-container. The toast is hidden by default and shown with .show. Add .toast-instant to skip the fade animation, .toast-translucent for a blurred translucent background, .theme-* for color variants, and data-bs-theme="dark" for dark mode. The toast transition only applies when the user has not requested reduced motion.' } },
    ]);
}

export default com(Css);
