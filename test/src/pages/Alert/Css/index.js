import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'Alert uses CSS variables for background, text color, border, padding, gap, and link color. Theme classes set color mode adaptive values through those variables.' } },
        { h4: { _: 'Sass loops' } },
        { p: { _: 'Bootstrap generates the alert theme modifier classes with a Sass loop that overrides the alert CSS variables.' } },
    ]);
}

export default com(Css);
