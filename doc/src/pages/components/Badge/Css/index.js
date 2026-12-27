import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'Badge uses CSS variables for gap, padding, font size, color, background, border, and border radius. Theme and mode props map to Bootstrap’s .theme-*, .badge-subtle, and .badge-outline classes. Use size: "lg" for .badge-lg and pill for .rounded-pill.' } },
    ]);
}

export default com(Css);
