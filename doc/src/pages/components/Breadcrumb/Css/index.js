import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'Breadcrumb uses CSS variables for font size, background, link colors, spacing, border radius, and the default divider icon. Override them on Breadcrumb or with the style prop.' } },
    ]);
}

export default com(Css);
