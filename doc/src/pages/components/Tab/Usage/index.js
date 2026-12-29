import com from '@xso/com';
import {Table} from "@xso/ui";

const dataAttributes = [
    { name: 'data-bs-toggle="tab"', description: 'Activates tab navigation on a trigger element. Set toggle: "tab" on Nav.Button, Nav.Link, or ListGroup links.' },
    { name: 'data-bs-target', description: 'CSS selector for the tab pane to show. Set target on Nav triggers, or use href on ListGroup links.' },
    { name: 'data-bs-hash', description: 'When set on a tab pane, shows that pane when the URL fragment matches its id. Set hash to true on Tab.Pane.' },
];

const tabProps = [
    { name: 'tag', type: 'string', default: "'div'", description: 'Element used for the .tab-content container.' },
];

const paneProps = [
    { name: 'tag', type: 'string', default: "'div'", description: 'Element used for the .tab-pane panel.' },
    { name: 'id', type: 'string', default: 'null', description: 'Id of the pane matched by trigger target or href selectors.' },
    { name: 'active', type: 'boolean', default: 'false', description: 'Shows the pane as active and adds the active and show classes.' },
    { name: 'instant', type: 'boolean', default: 'false', description: 'Adds .tab-pane-instant to skip the fade-in transition.' },
    { name: 'hash', type: 'boolean', default: 'false', description: 'Adds data-bs-hash so the pane opens when the URL fragment matches its id.' },
    { name: 'role', type: 'string', default: "'tabpanel'", description: 'ARIA role for the pane.' },
    { name: 'ariaLabelledBy', type: 'string', default: 'null', description: 'Id of the trigger that labels the pane.' },
    { name: 'ariaLabel', type: 'string', default: 'null', description: 'Accessible label for the pane when no trigger label is used.' },
    { name: 'tabindex', type: 'number, string', default: '0', description: 'Tab index for the pane, making it focusable. Set to null to omit it.' },
];

const methods = [
    { name: 'dispose', description: 'Destroys an element’s tab instance.' },
    { name: 'getInstance', description: 'Gets the tab instance associated with a DOM element.' },
    { name: 'getOrCreateInstance', description: 'Gets the tab instance associated with a DOM element or creates a new one.' },
    { name: 'show', description: 'Selects the tab and shows its associated pane. Returns a promise that resolves after shown.bs.tab.' },
];

const events = [
    { name: 'hide.bs.tab', description: 'Fires when a new tab is to be shown and the previous active tab will be hidden. target is the current tab and relatedTarget is the new tab.' },
    { name: 'hidden.bs.tab', description: 'Fires after a new tab is shown and the previous active tab is hidden. target is the previous tab and relatedTarget is the new tab.' },
    { name: 'show.bs.tab', description: 'Fires before the new tab is shown. target is the new tab and relatedTarget is the previous active tab.' },
    { name: 'shown.bs.tab', description: 'Fires after the new tab is shown. target is the new tab and relatedTarget is the previous active tab.' },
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
        { p: { _: 'Tab renders .tab-content and Tab.Pane renders .tab-pane with data attributes and initializes Bootstrap Tab instances for triggers targeting panes in its content.' } },
        table(['Attribute', 'Description'], dataAttributes.map(({ name, description }) => [
            { code: { _: name } },
            description,
        ])),
        { h4: { _: 'Tab props' } },
        table(['Prop', 'Type', 'Default', 'Description'], tabProps.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'Tab.Pane props' } },
        table(['Prop', 'Type', 'Default', 'Description'], paneProps.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'Via JavaScript' } },
        { p: { _: 'Tab initializes a Bootstrap Tab instance for each trigger targeting its panes when mounted and disposes those instances on unmount. You can also access instances manually from trigger elements.' } },
        { pre: { _: { code: { _: [
            "const triggerEl = document.querySelector('#myTab button[data-bs-target=\"#profile-tab-pane\"]')",
            'bootstrap.Tab.getInstance(triggerEl).show()',
        ].join('\n') } } } },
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
            "const tabEl = document.querySelector('button[data-bs-toggle=\"tab\"]')",
            "tabEl.addEventListener('shown.bs.tab', (event) => {",
            '  // event.target is the newly activated tab.',
            '  // event.relatedTarget is the previous active tab.',
            '})',
        ].join('\n') } } } },
        { h4: { _: 'Dependencies' } },
        { p: { _: 'The Tab plugin depends on Nav components for styling. Triggers inside a Menu are not supported.' } },
    ]);
}

export default com(Usage);
