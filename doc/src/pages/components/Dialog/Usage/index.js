import com from '@xso/com';
import {Table} from "@xso/ui";

const dataAttributes = [
    { name: 'data-bs-toggle="dialog"', description: 'Opens or toggles the dialog from the trigger element. Set toggle: "dialog" on Button.' },
    { name: 'data-bs-target', description: 'CSS selector for the dialog element to show or hide. Set target on Button.' },
    { name: 'data-bs-dismiss="dialog"', description: 'Closes the dialog when activated. Set dismiss: "dialog" on Button or Button.Close.' },
];

const options = [
    { name: 'backdrop', type: 'boolean, "static"', default: 'true', description: 'For modal dialogs, clicking the backdrop dismisses the dialog. Use "static" to keep it open, or false to hide the backdrop. Has no effect on non-modal dialogs.' },
    { name: 'keyboard', type: 'boolean', default: 'true', description: 'Closes the dialog when the Escape key is pressed.' },
    { name: 'modal', type: 'boolean', default: 'true', description: 'Opens as a modal with showModal(), backdrop, and focus trapping. Set false to open non-modally with show().' },
];

const methods = [
    { name: 'show', description: 'Opens the dialog. Returns a promise that resolves after shown.bs.dialog fires.' },
    { name: 'hide', description: 'Hides the dialog. Returns a promise that resolves after hidden.bs.dialog fires.' },
    { name: 'toggle', description: 'Toggles the dialog. Returns a promise that resolves after shown.bs.dialog or hidden.bs.dialog fires.' },
    { name: 'handleUpdate', description: 'Provided for API consistency with Modal. Native dialogs handle their own positioning.' },
    { name: 'dispose', description: 'Destroys an element’s dialog instance.' },
    { name: 'getInstance', description: 'Gets the dialog instance associated with a DOM element.' },
    { name: 'getOrCreateInstance', description: 'Gets the dialog instance associated with a DOM element or creates a new one.' },
];

const events = [
    { name: 'show.bs.dialog', description: 'Fires immediately when the show method is called.' },
    { name: 'shown.bs.dialog', description: 'Fires when the dialog has been shown, after CSS transitions complete.' },
    { name: 'hide.bs.dialog', description: 'Fires immediately when the hide method is called.' },
    { name: 'hidden.bs.dialog', description: 'Fires after a Bootstrap hide finishes or after the browser closes an initialized dialog.' },
    { name: 'hidePrevented.bs.dialog', description: 'Fires when the backdrop is static and a click outside the dialog or an Escape key press with keyboard false occurs.' },
    { name: 'cancel.bs.dialog', description: 'Fires when Bootstrap handles a native close request or Escape in a non-modal dialog.' },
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
        { p: { _: 'Set toggle and target on Button to add data-bs-toggle="dialog" and data-bs-target. Use dismiss: "dialog" on Button or Button.Close inside the dialog to close it.' } },
        table(['Attribute', 'Description'], dataAttributes.map(({ name, description }) => [
            { code: { _: name } },
            description,
        ])),
        { h4: { _: 'Via JavaScript' } },
        { p: { _: 'Dialog initializes a Bootstrap Dialog instance automatically from props. The Bootstrap instance exposes show, hide, toggle, and dispose.' } },
        { pre: { _: { code: { _: [
            "const myDialog = new bootstrap.Dialog('#myDialog')",
            'myDialog.show()',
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
            "const myDialog = document.getElementById('myDialog')",
            "myDialog.addEventListener('hidden.bs.dialog', event => {",
            '  // Do something when the dialog closes.',
            '})',
        ].join('\n') } } } },
    ]);
}

export default com(Usage);
