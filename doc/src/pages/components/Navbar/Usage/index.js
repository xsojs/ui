import com from '@xso/com';
import {Table} from "@xso/ui";

const navbarProps = [
    { name: 'tag', type: 'string', default: "'nav'", description: 'Element used for the navbar. Use a generic element with role: "navigation" if needed.' },
    { name: 'expand', type: 'boolean, string', default: 'false', description: 'true always expands, false always uses the drawer, or a breakpoint name such as "md" expands above that container width.' },
    { name: 'translucent', type: 'boolean', default: 'false', description: 'Adds .navbar-translucent for a blurred, translucent background.' },
    { name: 'dark', type: 'boolean', default: 'false', description: 'Adds data-bs-theme="dark" to the navbar.' },
    { name: 'theme', type: 'string', default: 'null', description: 'Sets a custom data-bs-theme value.' },
    { name: 'bgTertiary', type: 'boolean', default: 'false', description: 'Legacy helper that adds bg-body-tertiary.' },
    { name: 'role', type: 'string', default: 'null', description: 'ARIA role for the navbar element. Use "navigation" when using a non-nav tag.' },
];

const brandProps = [
    { name: 'tag', type: 'string', default: "'a'", description: 'Element used for the brand.' },
    { name: 'href', type: 'string', default: 'null', description: 'Link destination when tag is a.' },
];

const navProps = [
    { name: 'bar', type: 'boolean', default: 'true', description: 'Navbar.Nav wraps Nav with bar: true to render .nav.navbar-nav. It accepts all Nav props.' },
];

const togglerProps = [
    { name: 'target', type: 'string', default: 'null', description: 'CSS selector for the drawer or content to toggle, such as "#navbarDrawer".' },
    { name: 'controls', type: 'string', default: 'null', description: 'Overrides aria-controls. Defaults to the target selector without its leading #.' },
    { name: 'toggle', type: 'string', default: "'drawer'", description: 'Bootstrap toggle plugin set on data-bs-toggle.' },
    { name: 'label', type: 'string', default: "'Toggle navigation'", description: 'Accessible label for the toggler button.' },
    { name: 'icon', type: 'boolean', default: 'true', description: 'Includes Navbar.TogglerIcon inside the button.' },
    { name: 'class', type: 'string', default: 'null', description: 'Additional classes merged with navbar-toggler.' },
];

const textProps = [
    { name: 'tag', type: 'string', default: "'span'", description: 'Element used for the navbar text or toggler icon.' },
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
        { h4: { _: 'Navbar props' } },
        table(['Prop', 'Type', 'Default', 'Description'], navbarProps.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'Navbar.Brand props' } },
        table(['Prop', 'Type', 'Default', 'Description'], brandProps.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'Navbar.Nav props' } },
        table(['Prop', 'Type', 'Default', 'Description'], navProps.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'Navbar.Toggler props' } },
        table(['Prop', 'Type', 'Default', 'Description'], togglerProps.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'Navbar.TogglerIcon and Navbar.Text props' } },
        table(['Prop', 'Type', 'Default', 'Description'], textProps.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'JavaScript behavior' } },
        { p: { _: 'Navbar has no JavaScript plugin of its own. Navbar.Toggler toggles its target through the Bootstrap Drawer plugin, Menu components use the Menu plugin, and responsive expand behavior is CSS-based.' } },
    ]);
}

export default com(Usage);
