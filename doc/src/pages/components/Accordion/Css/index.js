import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'Accordion styles use CSS variables for padding, colors, background, border, radius, gap, and icon transforms. Override them with the style prop or custom CSS.' } },
    ]);
}

export default com(Css);
