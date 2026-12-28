import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'Dialog styles use CSS variables for sizing, spacing, colors, border, shadow, animation, backdrop, and header and footer layout. Override them through the style prop or custom CSS.' } },
        { ul: { _: [
            { li: { _: 'Sizing and spacing: --bs-dialog-padding, --bs-dialog-width, --bs-dialog-margin.' } },
            { li: { _: 'Colors and borders: --bs-dialog-color, --bs-dialog-bg, --bs-dialog-border-color, --bs-dialog-border-width, --bs-dialog-border-radius, --bs-dialog-inner-border-radius, and --bs-dialog-box-shadow.' } },
            { li: { _: 'Transitions and backdrop: --bs-dialog-transition-property, --bs-dialog-transition-duration, --bs-dialog-transition-timing, --bs-dialog-backdrop-bg, and --bs-dialog-backdrop-blur.' } },
            { li: { _: 'Header and footer: --bs-dialog-header-padding, --bs-dialog-header-border-color, --bs-dialog-header-border-width, --bs-dialog-footer-padding, --bs-dialog-footer-border-color, --bs-dialog-footer-border-width, and --bs-dialog-footer-gap.' } },
        ] } },
        { h4: { _: 'Sizes' } },
        { p: { _: 'Set size to sm, lg, xl, or 2xl to apply .dialog-sm, .dialog-lg, .dialog-xl, or .dialog-2xl. The default width is 500px. Bootstrap defines these widths in the $dialog-sizes Sass map.' } },
    ]);
}

export default com(Css);
