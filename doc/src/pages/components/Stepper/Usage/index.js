import com from '@xso/com';
import {Table} from "@xso/ui";

const stepperProps = [
    { name: 'tag', type: 'string', default: "'ol'", description: 'Element used for the stepper list. Use div for anchor or button steps.' },
    { name: 'horizontal', type: 'boolean, string, object', default: 'false', description: 'true makes the stepper horizontal, or pass a breakpoint name such as sm, md, lg, xl, or 2xl for a responsive horizontal stepper.' },
    { name: 'vertical', type: 'boolean', default: 'false', description: 'Adds .stepper-vertical for explicit vertical steppers.' },
    { name: 'gap', type: 'string, number', default: 'null', description: 'Sets --bs-stepper-gap. Numbers are treated as pixels.' },
];

const itemProps = [
    { name: 'tag', type: 'string', default: "'li'", description: 'Element used for the step. Stepper.Link uses a, and Stepper.Button uses button.' },
    { name: 'type', type: 'string', default: "'button'", description: 'Button type when tag is button.' },
    { name: 'role', type: 'string', default: 'null', description: 'ARIA role, such as "button" for in-page anchor steps.' },
    { name: 'href', type: 'string', default: 'null', description: 'Link destination for anchor steps. Anchor items default to "#" and prevent default navigation when no click handler is provided.' },
    { name: 'target', type: 'string', default: 'null', description: 'Anchor target attribute for link steps.' },
    { name: 'rel', type: 'string', default: 'null', description: 'Anchor rel attribute for link steps.' },
    { name: 'active', type: 'boolean', default: 'false', description: 'Applies the active state to the step.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables button steps and applies disabled styles to other steps.' },
    { name: 'theme', type: 'string', default: 'null', description: 'Applies a contextual theme class to the step. mode is accepted as an alias.' },
    { name: 'ariaCurrent', type: 'boolean, string', default: 'null', description: 'Sets aria-current. true maps to "step".' },
];

const overflowProps = [
    { name: 'tag', type: 'string', default: "'div'", description: 'Element used for the overflow wrapper.' },
    { name: 'tabindex', type: 'number, string', default: '0', description: 'Tab index for keyboard scrolling. Set to null to omit it.' },
    { name: 'role', type: 'string', default: 'null', description: 'ARIA role for the wrapper. Defaults to "region" when ariaLabel is provided.' },
    { name: 'ariaLabel', type: 'string', default: 'null', description: 'Accessible label for the scrollable region.' },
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
        { h4: { _: 'Stepper props' } },
        table(['Prop', 'Type', 'Default', 'Description'], stepperProps.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'Stepper.Item props' } },
        table(['Prop', 'Type', 'Default', 'Description'], itemProps.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'Stepper.Link and Stepper.Button' } },
        { p: { _: 'Stepper.Link sets tag to a and defaults href to "#" with default navigation prevented when no click handler is provided. Stepper.Button sets tag to button. Both accept all Stepper.Item props.' } },
        { h4: { _: 'Stepper.Overflow props' } },
        table(['Prop', 'Type', 'Default', 'Description'], overflowProps.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'JavaScript behavior' } },
        { p: { _: 'Stepper is CSS-only and requires no JavaScript plugin, data attributes, or initialization. Update active steps and ariaCurrent in your application logic.' } },
    ]);
}

export default com(Usage);
