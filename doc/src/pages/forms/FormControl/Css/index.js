import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'Form controls, labels, and form text are styled with CSS variables for sizing, colors, borders, focus rings, and spacing. Override them with the style prop or custom CSS.' } },
    ]);
}

export default com(Css);
