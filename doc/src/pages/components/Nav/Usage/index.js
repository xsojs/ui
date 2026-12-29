import com from '@xso/com';
import {Table} from "@xso/ui";

const navProps = [
    { name: 'tag', type: 'string', default: "'ul'", description: 'Element used for the nav. Use "nav" with direct links or buttons, or "ol" when order matters.' },
    { name: 'bar', type: 'boolean', default: 'false', description: 'Adds .navbar-nav alongside .nav for use inside Navbar.' },
    { name: 'tabs', type: 'boolean', default: 'false', description: 'Adds .nav-tabs for a tabbed interface style.' },
    { name: 'pills', type: 'boolean', default: 'false', description: 'Adds .nav-pills for a themed pill style.' },
    { name: 'underline', type: 'boolean', default: 'false', description: 'Adds .nav-underline for an underlined active indicator.' },
    { name: 'fill', type: 'boolean', default: 'false', description: 'Adds .nav-fill to proportionately fill available width.' },
    { name: 'justified', type: 'boolean', default: 'false', description: 'Adds .nav-justified so every item has equal width.' },
    { name: 'vertical', type: 'boolean', default: 'false', description: 'Adds .flex-column, and .nav-pills-vertical when pills is true.' },
    { name: 'scroll', type: 'boolean', default: 'false', description: 'Adds .navbar-nav-scroll when bar is true.' },
    { name: 'role', type: 'string', default: 'null', description: 'Sets an ARIA role, such as "tablist" for tab navigation.' },
    { name: 'ariaOrientation', type: 'string', default: 'null', description: 'Sets aria-orientation, such as "vertical" for vertical tabs.' },
];

const itemProps = [
    { name: 'tag', type: 'string', default: "'li'", description: 'Element used for the nav item.' },
    { name: 'keep', type: 'boolean', default: 'false', description: 'Adds .nav-overflow-keep to prevent the item from collapsing in Nav.Overflow.' },
    { name: 'overflow', type: 'boolean', default: 'false', description: 'Adds .nav-overflow-item for a custom overflow toggle item.' },
];

const linkProps = [
    { name: 'tag', type: 'string', default: "'a'", description: 'Element used for the link. Nav.Button sets tag to button.' },
    { name: 'type', type: 'string', default: "'button'", description: 'Button type when the link renders a button element.' },
    { name: 'href', type: 'string', default: "'#'", description: 'Link destination when the link renders an anchor element. When no click handler is provided and href is #, default navigation is prevented to avoid scroll jumps.' },
    { name: 'role', type: 'string', default: 'null', description: 'ARIA role. Use "button" for menu triggers rendered as links.' },
    { name: 'active', type: 'boolean', default: 'false', description: 'Applies the active state to the nav link.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables buttons and styles links with .disabled and aria-disabled="true".' },
    { name: 'menuToggle', type: 'boolean', default: 'false', description: 'Adds data-bs-toggle="menu" and defaults aria-expanded to false.' },
    { name: 'toggle', type: 'string', default: 'null', description: 'Sets data-bs-toggle for Bootstrap plugins such as menu or tab.' },
    { name: 'target', type: 'string', default: 'null', description: 'Sets data-bs-target for the toggle plugin.' },
    { name: 'ariaCurrent', type: 'boolean, string', default: 'null', description: 'Sets aria-current. true maps to "page".' },
    { name: 'ariaExpanded', type: 'boolean', default: 'null', description: 'Sets aria-expanded for toggles and menu triggers.' },
    { name: 'ariaHasPopup', type: 'boolean, string', default: 'null', description: 'Sets aria-haspopup.' },
    { name: 'ariaControls', type: 'string', default: 'null', description: 'Sets aria-controls for the controlled element.' },
    { name: 'ariaSelected', type: 'boolean', default: 'null', description: 'Sets aria-selected for dynamic tab triggers.' },
    { name: 'ariaLabel', type: 'string', default: 'null', description: 'Accessible name for icon-only links or buttons.' },
];

function table(headers, rows) {
    return { [Table]: { _: [
        { thead: { _: { tr: { _: headers.map((header) => ({ th: { scope: 'col', _: header } })) } } } },
        { tbody: { _: rows.map((cells) => ({
            tr: { _: cells.map((cell) => ({ td: { _: cell } })) },
        })) } },
    ] } };
}

function Usage() {
    this.view(() => [
        { h3: { _: 'Usage' } },
        { h4: { _: 'Nav props' } },
        table(['Prop', 'Type', 'Default', 'Description'], navProps.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'Nav.Item props' } },
        table(['Prop', 'Type', 'Default', 'Description'], itemProps.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'Nav.Link and Nav.Button props' } },
        table(['Prop', 'Type', 'Default', 'Description'], linkProps.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'JavaScript behavior' } },
        { p: { _: 'Nav styling requires no JavaScript. For interactive tabs, set toggle: "tab" and target on each Nav.Link or Nav.Button and use the Tab component with matching Tab.Pane elements. For drop-down navigation, set menuToggle: true and pair the trigger with Menu. To automatically collapse overflowing items, wrap Nav in Nav.Overflow; see the Nav overflow page.' } },
    ]);
}

export default com(Usage);
