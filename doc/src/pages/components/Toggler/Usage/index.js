import com from '@xso/com';
import {Table} from "@xso/ui";

const dataAttributes = [
    { name: 'data-bs-toggle="toggler"', description: 'Initializes the toggler on the trigger element. Toggler renders this attribute by default.' },
    { name: 'data-bs-target', description: 'Optional CSS selector for the element or elements whose attribute is toggled. Set target on Toggler or Button.' },
    { name: 'data-bs-attribute', description: 'Name of the HTML attribute to toggle, such as class, hidden, or disabled. Defaults to class.' },
    { name: 'data-bs-value', description: 'Value to set when the attribute is on. Toggling is a no-op when no value is set.' },
];

const props = [
    { name: 'tag', type: 'string', default: "'div'", description: 'Element used for the toggler element.' },
    { name: 'type', type: 'string', default: "'button'", description: 'Button type when tag is button.' },
    { name: 'toggle', type: 'boolean, string', default: 'true', description: 'Renders data-bs-toggle="toggler" when true, or a custom toggle value. Set to false for target-only elements that only define value and attribute.' },
    { name: 'target', type: 'string', default: 'null', description: 'CSS selector for the elements whose attribute is toggled. Sets data-bs-target.' },
    { name: 'attribute', type: 'string', default: "'class'", description: 'Name of the attribute to toggle. Sets data-bs-attribute.' },
    { name: 'value', type: 'string, number, boolean', default: 'null', description: 'Value to toggle for the attribute. Sets data-bs-value. Toggling is a no-op when null.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables button elements and marks other elements as disabled.' },
    { name: 'role', type: 'string', default: 'null', description: 'ARIA role for the element.' },
    { name: 'ariaLabel', type: 'string', default: 'null', description: 'Accessible label for icon-only or non-text togglers.' },
];

const options = [
    { name: 'attribute', type: 'string', default: "'class'", description: 'The attribute toggled on each click.' },
    { name: 'value', type: 'string, number, boolean', default: 'null', description: 'The value to toggle for the attribute, such as a class name. Toggling is a no-op when no value is set.' },
];

const methods = [
    { name: 'dispose', description: 'Destroys the toggler instance and removes its data.' },
    { name: 'toggle', description: 'Toggles the chosen attribute on the toggler element.' },
    { name: 'getInstance', description: 'Gets the toggler instance associated with a DOM element.' },
    { name: 'getOrCreateInstance', description: 'Gets the toggler instance associated with a DOM element or creates a new one.' },
];

const events = [
    { name: 'toggle.bs.toggler', description: 'Fires immediately when the toggle instance method is called. Call preventDefault to cancel the toggle.' },
    { name: 'toggled.bs.toggler', description: 'Fires after the element’s attribute has been changed.' },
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
        { p: { _: 'Toggler renders data-bs-toggle="toggler" by default and maps target, attribute, and value to the matching data attributes. Raw markup can also use the native data attributes directly.' } },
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
        { h4: { _: 'Options' } },
        { p: { _: 'Options are read from the toggled element. For target elements, put value and attribute on the target element, not on the trigger.' } },
        table(['Name', 'Type', 'Default', 'Description'], options.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'Via JavaScript' } },
        { p: { _: 'Toggler initializes Bootstrap Toggler instances on elements that define a value. You can also create instances manually when needed.' } },
        { pre: { _: { code: { _: [
            "const togglerElementList = Array.from(document.querySelectorAll('[data-bs-toggle=\"toggler\"]'))",
            'const togglerList = togglerElementList.map(togglerEl => new bootstrap.Toggler(togglerEl))',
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
            "const myToggler = document.getElementById('myToggler')",
            "myToggler.addEventListener('toggle.bs.toggler', () => {",
            '  // Do something before the attribute is toggled.',
            '})',
        ].join('\n') } } } },
        { h4: { _: 'Dependencies' } },
        { p: { _: 'Toggler is a standalone JavaScript plugin with no dependencies on other Bootstrap components. Toggler has no CSS of its own.' } },
    ]);
}

export default com(Usage);
