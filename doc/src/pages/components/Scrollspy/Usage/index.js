import com from '@xso/com';
import {Table} from "@xso/ui";

const dataAttributes = [
    { name: 'data-bs-spy="scroll"', description: 'Enables ScrollSpy on the scrollable element. Scrollspy renders this attribute automatically.' },
    { name: 'data-bs-target', description: 'CSS selector for the navigation whose links match sections in the spied container.' },
    { name: 'data-bs-root-margin', description: 'Raw IntersectionObserver rootMargin override. Takes precedence over topMargin.' },
    { name: 'data-bs-smooth-scroll', description: 'When true, smoothly scrolls to sections when links are clicked.' },
    { name: 'data-bs-threshold', description: 'IntersectionObserver threshold values as a comma-separated list.' },
    { name: 'data-bs-top-margin', description: 'Position of the activation line from the top of the scroll root, as a percentage or pixel value.' },
];

const props = [
    { name: 'tag', type: 'string', default: "'div'", description: 'Element used for the scrollable spied container.' },
    { name: 'target', type: 'string, element', default: 'null', description: 'Selector or element for the navigation whose links match sections in the spied container.' },
    { name: 'rootMargin', type: 'string, null', default: 'null', description: 'Raw IntersectionObserver rootMargin override. Takes precedence over topMargin. Leave null to derive from topMargin.' },
    { name: 'smoothScroll', type: 'boolean', default: 'false', description: 'Smoothly scrolls when a user clicks a link targeting a section in the spied container.' },
    { name: 'threshold', type: 'array, string', default: '[0]', description: 'IntersectionObserver threshold values used when calculating scroll position.' },
    { name: 'topMargin', type: 'string', default: "'12%'", description: 'Activation line position from the top of the scroll root, as a percentage such as 12% or pixels such as 96px. Ignored when rootMargin is set.' },
    { name: 'tabindex', type: 'number, string', default: '0', description: 'Tab index for the scrollable container. Set to null to omit it.' },
    { name: 'ariaLabel', type: 'string', default: 'null', description: 'Accessible label for the scrollable container.' },
];

const methods = [
    { name: 'dispose', description: 'Destroys the scrollspy instance and removes its listeners and observers.' },
    { name: 'getInstance', description: 'Gets the scrollspy instance associated with a DOM element.' },
    { name: 'getOrCreateInstance', description: 'Gets the scrollspy instance associated with a DOM element or creates a new one.' },
    { name: 'refresh', description: 'Recalculates sections and links. Call after adding or removing elements or when a hidden container becomes visible.' },
];

const events = [
    { name: 'activate.bs.scrollspy', description: 'Fires on the scroll element whenever an anchor is activated by Scrollspy. relatedTarget contains the active link.' },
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
        { p: { _: 'Scrollspy renders data-bs-spy="scroll" and data-bs-target on the spied container and maps props to Bootstrap ScrollSpy options. Raw markup can also use the native data attributes.' } },
        table(['Attribute', 'Description'], dataAttributes.map(({ name, description }) => [
            { code: { _: name } },
            description,
        ])),
        { h4: { _: 'Props and options' } },
        table(['Name', 'Type', 'Default', 'Description'], props.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'Via JavaScript' } },
        { p: { _: 'Scrollspy initializes a Bootstrap ScrollSpy instance automatically. You can also create one manually for a container.' } },
        { pre: { _: { code: { _: [
            "const scrollSpy = new bootstrap.ScrollSpy(document.body, {",
            "  target: '#navbar-example'",
            '})',
        ].join('\n') } } } },
        { h4: { _: 'Methods' } },
        table(['Method', 'Description'], methods.map(({ name, description }) => [
            { code: { _: name } },
            description,
        ])),
        { pre: { _: { code: { _: [
            "const dataSpyList = document.querySelectorAll('[data-bs-spy=\"scroll\"]')",
            'dataSpyList.forEach((dataSpyEl) => {',
            '  bootstrap.ScrollSpy.getInstance(dataSpyEl).refresh()',
            '})',
        ].join('\n') } } } },
        { h4: { _: 'Events' } },
        table(['Event', 'Description'], events.map(({ name, description }) => [
            { code: { _: name } },
            description,
        ])),
        { pre: { _: { code: { _: [
            "const firstScrollSpyEl = document.querySelector('[data-bs-spy=\"scroll\"]')",
            "firstScrollSpyEl.addEventListener('activate.bs.scrollspy', (event) => {",
            '  // Do something with event.relatedTarget.',
            '})',
        ].join('\n') } } } },
    ]);
}

export default com(Usage);
