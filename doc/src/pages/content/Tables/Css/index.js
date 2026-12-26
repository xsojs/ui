import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'Bootstrap tables use CSS variables for cell padding, colors, borders, striping, active states, and hover states. XSO Table props map to the corresponding Bootstrap modifier classes.' } },
        { h4: { _: 'Customizing' } },
        { p: { _: 'Customize table appearance with the striped, active, and hover background factor variables, or override the table CSS variables in your own stylesheet.' } },
    ]);
}

export default com(Css);
