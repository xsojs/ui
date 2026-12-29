import com from '@xso/com';
import {Table} from "@xso/ui";

const dataAttributes = [
    { name: 'data-bs-dismiss="toast"', description: 'On a close control, dismisses the toast when activated. Set dismiss: "toast" on Button or Button.Close.' },
    { name: 'data-bs-autohide', description: 'Whether the toast hides automatically after the delay. Toast renders this when autohide is false.' },
    { name: 'data-bs-delay', description: 'Time in milliseconds before hiding when autohide is enabled. Toast renders this from the delay prop.' },
];

const props = [
    { name: 'tag', type: 'string', default: "'div'", description: 'Element used for the toast.' },
    { name: 'id', type: 'string', default: 'null', description: 'Toast id. Generates a unique id when omitted.' },
    { name: 'autohide', type: 'boolean', default: 'true', description: 'Automatically hides the toast after the delay.' },
    { name: 'delay', type: 'number', default: '5000', description: 'Delay in milliseconds before hiding when autohide is enabled.' },
    { name: 'show', type: 'boolean', default: 'false', description: 'Shows the toast when set to true and hides it when set back to false.' },
    { name: 'instant', type: 'boolean', default: 'false', description: 'Adds .toast-instant to skip the fade animation.' },
    { name: 'translucent', type: 'boolean', default: 'false', description: 'Adds .toast-translucent for a backdrop blur and saturation filter.' },
    { name: 'dark', type: 'boolean', default: 'false', description: 'Adds data-bs-theme="dark" to the toast.' },
    { name: 'theme', type: 'string', default: 'null', description: 'Applies a contextual theme class to the toast. mode is accepted as an alias.' },
    { name: 'role', type: 'string', default: "'alert'", description: 'ARIA role for the toast. Use "status" for less urgent messages.' },
    { name: 'ariaLive', type: 'string', default: "'assertive'", description: 'Sets aria-live. Use "polite" for status messages.' },
    { name: 'ariaAtomic', type: 'boolean, string', default: 'true', description: 'Sets aria-atomic so the whole toast is announced as one unit.' },
    { name: 'onShow', type: 'function', default: 'null', description: 'Callback fired on show.bs.toast.' },
    { name: 'onShown', type: 'function', default: 'null', description: 'Callback fired on shown.bs.toast.' },
    { name: 'onHide', type: 'function', default: 'null', description: 'Callback fired on hide.bs.toast.' },
    { name: 'onHidden', type: 'function', default: 'null', description: 'Callback fired on hidden.bs.toast.' },
];

const options = [
    { name: 'autohide', type: 'boolean', default: 'true', description: 'Automatically hide the toast after the delay.' },
    { name: 'delay', type: 'number', default: '5000', description: 'Delay in milliseconds before hiding the toast.' },
];

const methods = [
    { name: 'dispose', description: 'Hides an element’s toast and removes its listeners. The toast remains in the DOM but no longer shows.' },
    { name: 'getInstance', description: 'Gets the toast instance associated with a DOM element.' },
    { name: 'getOrCreateInstance', description: 'Gets the toast instance associated with a DOM element or creates a new one.' },
    { name: 'hide', description: 'Hides the toast. Returns a promise that resolves after hidden.bs.toast.' },
    { name: 'isShown', description: 'Returns a boolean indicating whether the toast is shown.' },
    { name: 'show', description: 'Shows the toast. Returns a promise that resolves after shown.bs.toast.' },
];

const events = [
    { name: 'hide.bs.toast', description: 'Fires immediately when the hide instance method is called.' },
    { name: 'hidden.bs.toast', description: 'Fires when the toast has finished being hidden.' },
    { name: 'show.bs.toast', description: 'Fires immediately when the show instance method is called.' },
    { name: 'shown.bs.toast', description: 'Fires when the toast has been made visible.' },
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
        { p: { _: 'Toast renders data attributes for options and initializes Bootstrap Toast instances automatically. Only dismissal works through a data attribute trigger; show a toast through the show prop or JavaScript.' } },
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
        { h4: { _: 'Subcomponents' } },
        { p: { _: 'Toast.Header renders .toast-header, Toast.Body renders .toast-body, and Toast.Container renders .toast-container. Use Button.Close with dismiss: "toast" or Button with dismiss: "toast" for close controls.' } },
        { h4: { _: 'Via JavaScript' } },
        { p: { _: 'Toast initializes a Bootstrap Toast instance automatically. You can also create instances manually or call show on an instance.' } },
        { pre: { _: { code: { _: [
            "const toastElList = document.querySelectorAll('.toast')",
            'const toastList = [...toastElList].map(toastEl => new bootstrap.Toast(toastEl))',
            '',
            "const toastEl = document.getElementById('myToast')",
            'bootstrap.Toast.getOrCreateInstance(toastEl).show()',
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
            "const myToastEl = document.getElementById('myToast')",
            "myToastEl.addEventListener('hidden.bs.toast', () => {",
            '  // Do something after the toast is hidden.',
            '})',
        ].join('\n') } } } },
    ]);
}

export default com(Usage);
