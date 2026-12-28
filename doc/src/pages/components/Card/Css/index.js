import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'Cards use CSS variables for spacing, borders, radius, colors, background, and shadows. Override them with the style prop or custom CSS.' } },
    ]);
}

export default com(Css);
