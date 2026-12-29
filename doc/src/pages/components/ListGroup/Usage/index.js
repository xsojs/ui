import com from '@xso/com';
import {Table} from "@xso/ui";

const groupProps = [
    { name: 'tag', type: 'string', default: "'ul' or 'ol'", description: 'Element used for the list group. Defaults to ol when numbered is true.' },
    { name: 'flush', type: 'boolean', default: 'false', description: 'Removes borders and rounded corners for edge-to-edge items.' },
    { name: 'numbered', type: 'boolean', default: 'false', description: 'Adds list-group-numbered and CSS-generated numbers.' },
    { name: 'horizontal', type: 'boolean, string', default: 'false', description: 'Makes the list horizontal with true, or from a container breakpoint such as sm, md, lg, xl, or 2xl.' },
    { name: 'role', type: 'string', default: 'null', description: 'Sets an ARIA role, such as "tablist" for tab navigation.' },
    { name: 'ariaLabel', type: 'string', default: 'null', description: 'Accessible label for the list group.' },
    { name: 'theme', type: 'string', default: 'null', description: 'Applies a contextual theme class to the whole list group. mode is accepted as an alias.' },
];

const itemProps = [
    { name: 'tag', type: 'string', default: "'li'", description: 'Element used for the item. ListGroup.Link uses a, and ListGroup.Button uses button.' },
    { name: 'href', type: 'string', default: 'null', description: 'Link destination when the item renders an anchor element.' },
    { name: 'target', type: 'string', default: 'null', description: 'Anchor target attribute for link items.' },
    { name: 'rel', type: 'string', default: 'null', description: 'Anchor rel attribute for link items.' },
    { name: 'type', type: 'string', default: "'button'", description: 'Button type when the item renders a button element.' },
    { name: 'active', type: 'boolean', default: 'false', description: 'Applies the active state to mark the current selection.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables buttons and styles links or other items as disabled.' },
    { name: 'action', type: 'boolean', default: 'null', description: 'Adds list-group-item-action. Defaults to true for anchor and button items.' },
    { name: 'theme', type: 'string', default: 'null', description: 'Applies a contextual theme class. mode is accepted as an alias.' },
    { name: 'ariaCurrent', type: 'boolean, string', default: 'null', description: 'Sets aria-current for the selected item.' },
    { name: 'role', type: 'string', default: 'null', description: 'Sets an ARIA role, such as "tab" for tab triggers.' },
    { name: 'toggle', type: 'string', default: 'null', description: 'Sets data-bs-toggle for Bootstrap plugins such as tab.' },
    { name: 'ariaControls', type: 'string', default: 'null', description: 'Sets aria-controls for the controlled tab pane.' },
    { name: 'ariaSelected', type: 'boolean', default: 'null', description: 'Sets aria-selected for dynamic tab triggers.' },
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
        { h4: { _: 'ListGroup props' } },
        table(['Prop', 'Type', 'Default', 'Description'], groupProps.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'ListGroup.Item props' } },
        table(['Prop', 'Type', 'Default', 'Description'], itemProps.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'ListGroup.Link and ListGroup.Button' } },
        { p: { _: 'ListGroup.Link sets tag to a and ListGroup.Button sets tag to button, so each adds .list-group-item and .list-group-item-action automatically. Both accept the same item props as ListGroup.Item.' } },
        { pre: { _: { code: { _: [
            'import {ListGroup} from "@xso/ui";',
            '',
            'function Example() {',
            '    this.view(() => [',
            '        { [ListGroup]: { _: [',
            '            { [ListGroup.Link]: { href: "#", active: true, ariaCurrent: true, _: "Active link" } },',
            '            { [ListGroup.Button]: { _: "Button item" } },',
            '            { [ListGroup.Button]: { disabled: true, _: "Disabled button" } },',
            '        ] } },',
            '    ]);',
            '}',
        ].join('\n') } } } },
        { h4: { _: 'JavaScript behavior' } },
        { p: { _: 'ListGroup is CSS-only and has no JavaScript plugin of its own. It requires no data attributes or initialization. Bootstrap’s Tab plugin can also use list group items as tab triggers when building tabbable panes with the Tab component.' } },
    ]);
}

export default com(Usage);
