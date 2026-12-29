import com from '@xso/com';
import {Table} from "@xso/ui";

const paginationProps = [
    { name: 'tag', type: 'string', default: "'ul'", description: 'Element used for the inner pagination list.' },
    { name: 'ariaLabel', type: 'string', default: "'Page navigation'", description: 'Accessible label applied to the wrapping nav element.' },
    { name: 'size', type: 'string', default: 'null', description: 'Set to sm or lg for smaller or larger pagination.' },
    { name: 'theme', type: 'string', default: 'null', description: 'Applies a contextual theme class to the pagination. mode is accepted as an alias.' },
];

const itemProps = [
    { name: 'tag', type: 'string', default: "'li'", description: 'Element used for the page item.' },
    { name: 'active', type: 'boolean', default: 'false', description: 'Applies the active state to the page item.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Applies the disabled state to the page item.' },
    { name: 'ariaCurrent', type: 'boolean, string', default: 'null', description: 'Sets aria-current on the item. true maps to "page".' },
];

const linkProps = [
    { name: 'tag', type: 'string', default: "'a'", description: 'Element used for the page link. Use "span" for non-interactive items or "button" for buttons.' },
    { name: 'type', type: 'string', default: "'button'", description: 'Button type when tag is button.' },
    { name: 'href', type: 'string', default: "'#'", description: 'Link destination when tag is a. When no click handler is provided and href is #, default navigation is prevented to avoid scroll jumps.' },
    { name: 'active', type: 'boolean', default: 'false', description: 'Applies the active state and defaults aria-current to "page".' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Applies the disabled state. Links receive aria-disabled="true" and tabindex="-1".' },
    { name: 'ariaCurrent', type: 'boolean, string', default: 'null', description: 'Sets aria-current. true maps to "page".' },
    { name: 'ariaLabel', type: 'string', default: 'null', description: 'Accessible name for icon-only links such as Previous or Next.' },
    { name: 'target', type: 'string', default: 'null', description: 'Anchor target attribute for link items.' },
    { name: 'rel', type: 'string', default: 'null', description: 'Anchor rel attribute for link items.' },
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
        { h4: { _: 'Pagination props' } },
        table(['Prop', 'Type', 'Default', 'Description'], paginationProps.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'Pagination.Item props' } },
        table(['Prop', 'Type', 'Default', 'Description'], itemProps.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'Pagination.Link props' } },
        table(['Prop', 'Type', 'Default', 'Description'], linkProps.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'JavaScript behavior' } },
        { p: { _: 'Pagination is CSS-only and requires no JavaScript plugin, data attributes, or initialization. Handle page navigation in your application by updating item active states and link href values.' } },
    ]);
}

export default com(Usage);
