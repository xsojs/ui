import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'List group styles use CSS variables for colors, borders, item padding, action states, disabled states, and active states. Override them through the style prop or custom CSS.' } },
        { ul: { _: [
            { li: { _: 'Colors, borders, and radius: --bs-list-group-color, --bs-list-group-bg, --bs-list-group-border-color, --bs-list-group-border-width, and --bs-list-group-border-radius.' } },
            { li: { _: 'Item spacing: --bs-list-group-item-padding-x and --bs-list-group-item-padding-y.' } },
            { li: { _: 'Action states: --bs-list-group-action-color, --bs-list-group-action-hover-color, --bs-list-group-action-hover-bg, --bs-list-group-action-active-color, and --bs-list-group-action-active-bg.' } },
            { li: { _: 'Disabled and active states: --bs-list-group-disabled-color, --bs-list-group-disabled-bg, --bs-list-group-active-color, --bs-list-group-active-bg, and --bs-list-group-active-border-color.' } },
        ] } },
        { h4: { _: 'Modifiers' } },
        { p: { _: 'ListGroup maps props to .list-group-flush, .list-group-numbered, and .list-group-horizontal, including responsive variants such as sm:list-group-horizontal and md:list-group-horizontal. ListGroup.Item maps to .list-group-item, .list-group-item-action, .active, .disabled, and contextual theme-* classes.' } },
    ]);
}

export default com(Css);
