import com from '@xso/com';
import {Table} from "@xso/ui";

const dataAttributes = [
    { name: 'data-bs-toggle="drawer"', description: 'Opens or toggles the drawer from the trigger element. Set toggle: "drawer" on Button.' },
    { name: 'data-bs-target', description: 'CSS selector for the drawer element to show or hide. Set target on Button, or use href on a link.' },
    { name: 'data-bs-dismiss="drawer"', description: 'Closes the drawer when activated. Set dismiss: "drawer" on Button or Button.Close.' },
];

const props = [
    { name: 'placement', type: 'string', default: "'start'", description: 'Edge the drawer opens from: start, end, top, or bottom. left and right are accepted as aliases.' },
    { name: 'fullscreen', type: 'boolean', default: 'false', description: 'Covers the entire viewport with drawer-fullscreen.' },
    { name: 'responsive', type: 'boolean, string', default: 'false', description: 'Breakpoint such as sm, md, lg, xl, or 2xl where Drawer becomes inline above it. true uses lg.' },
    { name: 'sheet', type: 'boolean', default: 'false', description: 'Bottom sheet styling with drawer-sheet. Use with placement: "bottom".' },
    { name: 'translucent', type: 'boolean', default: 'false', description: 'Blurs and saturates the background behind the drawer panel.' },
    { name: 'fitContent', type: 'boolean', default: 'false', description: 'Lets the drawer height fit its content with drawer-fit-content.' },
    { name: 'instant', type: 'boolean', default: 'false', description: 'Skips open and close animations.' },
    { name: 'open', type: 'boolean', default: 'false', description: 'Renders the native dialog with the open attribute.' },
    { name: 'scroll', type: 'boolean', default: 'false', description: 'Allows body scrolling while the drawer is open. With backdrop: false, opens non-modally.' },
    { name: 'backdrop', type: 'boolean, string', default: 'true', description: 'Shows a backdrop. Use "static" to prevent closing on outside clicks, or false to hide it.' },
    { name: 'keyboard', type: 'boolean', default: 'true', description: 'Closes the drawer when the Escape key is pressed.' },
    { name: 'dark', type: 'boolean', default: 'false', description: 'Adds data-bs-theme="dark" to the drawer.' },
    { name: 'theme', type: 'string', default: 'null', description: 'Sets a custom data-bs-theme value.' },
    { name: 'ariaLabel', type: 'string', default: 'null', description: 'Accessible name when no visible Drawer.Title is used.' },
    { name: 'ariaLabelledBy', type: 'string', default: 'null', description: 'Id of the visible Drawer.Title.' },
    { name: 'closedby', type: 'string', default: 'null', description: 'Native closedby value restored by Bootstrap when the drawer closes.' },
];

const options = [
    { name: 'backdrop', type: 'boolean, "static"', default: 'true', description: 'Applies a backdrop while the drawer is open. Use "static" for a backdrop that does not close the drawer when clicked.' },
    { name: 'keyboard', type: 'boolean', default: 'true', description: 'Closes the drawer when the Escape key is pressed.' },
    { name: 'scroll', type: 'boolean', default: 'false', description: 'Allows body scrolling while the drawer is open. Combined with backdrop: false, opens the drawer as non-modal with no focus trap.' },
];

const methods = [
    { name: 'show', description: 'Shows the drawer. Returns a promise that resolves after shown.bs.drawer fires.' },
    { name: 'hide', description: 'Hides the drawer. Returns a promise that resolves after hidden.bs.drawer fires.' },
    { name: 'toggle', description: 'Toggles the drawer. Returns a promise that resolves after shown.bs.drawer or hidden.bs.drawer fires.' },
    { name: 'dispose', description: 'Destroys an element’s drawer instance.' },
    { name: 'getInstance', description: 'Gets the drawer instance associated with a DOM element.' },
    { name: 'getOrCreateInstance', description: 'Gets the drawer instance associated with a DOM element or creates a new one.' },
];

const events = [
    { name: 'show.bs.drawer', description: 'Fires immediately when the show method is called.' },
    { name: 'shown.bs.drawer', description: 'Fires when the drawer has been shown, after CSS transitions complete.' },
    { name: 'hide.bs.drawer', description: 'Fires immediately when the hide method is called.' },
    { name: 'hidden.bs.drawer', description: 'Fires when the drawer has been hidden, after CSS transitions complete.' },
    { name: 'hidePrevented.bs.drawer', description: 'Fires when the backdrop is static and a click outside occurs, or when Escape is pressed with keyboard false.' },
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
        { h4: { _: 'Via data attributes' } },
        { p: { _: 'Set toggle and target on Button to add data-bs-toggle="drawer" and data-bs-target. Use dismiss: "drawer" on Button or Button.Close inside the drawer to close it.' } },
        table(['Attribute', 'Description'], dataAttributes.map(({ name, description }) => [
            { code: { _: name } },
            description,
        ])),
        { h4: { _: 'Component props' } },
        table(['Prop', 'Type', 'Default', 'Description'], props.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'Via JavaScript' } },
        { p: { _: 'Drawer initializes a Bootstrap Drawer instance automatically from props. The Bootstrap instance exposes show, hide, toggle, and dispose.' } },
        { pre: { _: { code: { _: [
            "const myDrawer = new bootstrap.Drawer('#myDrawer')",
            'myDrawer.show()',
        ].join('\n') } } } },
        { h4: { _: 'Options' } },
        table(['Name', 'Type', 'Default', 'Description'], options.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'Methods' } },
        table(['Method', 'Description'], methods.map(({ name, description }) => [
            { code: { _: name } },
            description,
        ])),
        { h4: { _: 'Events' } },
        table(['Event', 'Description'], events.map(({ name, description }) => [
            { code: { _: name } },
            description,
        ])),
        { pre: { _: { code: { _: [
            "const myDrawer = document.getElementById('myDrawer')",
            "myDrawer.addEventListener('hidden.bs.drawer', event => {",
            '  // Do something when the drawer closes.',
            '})',
        ].join('\n') } } } },
        { p: { _: 'Only one drawer is shown at a time through data-attribute triggers. Bootstrap restores the closedby value when a drawer closes and requests a hide when a responsive drawer crosses its breakpoint.' } },
    ]);
}

export default com(Usage);
