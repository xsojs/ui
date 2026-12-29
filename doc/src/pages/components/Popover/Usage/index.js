import com from '@xso/com';
import {Table} from "@xso/ui";

const dataAttributes = [
    { name: 'data-bs-toggle="popover"', description: 'Rendered automatically by Popover to identify and initialize the popover trigger.' },
    { name: 'data-bs-title', description: 'Title content shown in the popover header.' },
    { name: 'data-bs-content', description: 'Body content of the popover.' },
    { name: 'data-bs-placement', description: 'Where to place the popover relative to the trigger.' },
    { name: 'data-bs-trigger', description: 'How the popover opens: click, hover, focus, manual, or a combination.' },
    { name: 'data-bs-custom-class', description: 'Extra class names added to the popover for theming.' },
    { name: 'data-bs-html', description: 'When true, allows HTML in title and content.' },
];

const props = [
    { name: 'tag', type: 'string', default: "'span'", description: 'Element used for the trigger wrapper. It receives data-bs-toggle="popover" and defaults to .d-inline-block.' },
    { name: 'title', type: 'string, element, function', default: 'null', description: 'Popover header title. Zero-length title and content values do not show a popover.' },
    { name: 'content', type: 'string, element, function', default: 'null', description: 'Popover body content.' },
    { name: 'placement', type: 'string, function', default: "'right'", description: 'Placement such as top, right, bottom, left, or responsive values such as top md:right lg:bottom.' },
    { name: 'trigger', type: 'string', default: "'click'", description: 'Trigger combination: click, hover, focus, manual, or a space-separated combination.' },
    { name: 'container', type: 'string, element, false', default: 'false', description: 'Appends the popover to a specific element, such as "body" or ".dialog-body".' },
    { name: 'html', type: 'boolean', default: 'false', description: 'Allows HTML in title and content. Use only with trusted content.' },
    { name: 'animation', type: 'boolean', default: 'true', description: 'Applies a fade transition to the popover. Set false for instant display.' },
    { name: 'customClass', type: 'string, function', default: "''", description: 'Adds classes to the popover when shown.' },
    { name: 'delay', type: 'number, object', default: '0', description: 'Delay showing and hiding in milliseconds, or an object with show and hide values.' },
    { name: 'offset', type: 'array, string, function', default: '[0, 8]', description: 'Offset of the popover relative to its trigger.' },
    { name: 'fallbackPlacements', type: 'array', default: "['top', 'right', 'bottom', 'left']", description: 'Ordered fallback placements used when the preferred placement does not fit.' },
    { name: 'boundary', type: 'string, element', default: "'clippingParents'", description: 'Overflow constraint boundary for positioning.' },
    { name: 'selector', type: 'string, false', default: 'false', description: 'Delegates popovers to matching descendants when provided.' },
    { name: 'template', type: 'string', default: 'Bootstrap template', description: 'Base HTML template for the popover.' },
    { name: 'sanitize', type: 'boolean', default: 'true', description: 'Enables content sanitization for template, content, and title.' },
    { name: 'sanitizeFn', type: 'function, null', default: 'null', description: 'Custom sanitization function.' },
    { name: 'allowList', type: 'object', default: 'Default allowlist', description: 'Allowed tags and attributes for the content sanitizer.' },
    { name: 'floatingConfig', type: 'object, function, null', default: 'null', description: 'Custom Floating UI configuration merged with Bootstrap defaults.' },
    { name: 'tabindex', type: 'number, string', default: 'null', description: 'Tab index for the trigger wrapper, useful for wrapping disabled triggers.' },
    { name: 'ariaLabel', type: 'string', default: 'null', description: 'Accessible label for the trigger wrapper.' },
];

const methods = [
    { name: 'disable', description: 'Prevents the popover from being shown until re-enabled.' },
    { name: 'dispose', description: 'Hides and destroys the popover instance.' },
    { name: 'enable', description: 'Allows the popover to be shown.' },
    { name: 'getInstance', description: 'Gets the popover instance associated with a DOM element.' },
    { name: 'getOrCreateInstance', description: 'Gets the popover instance or creates a new one.' },
    { name: 'hide', description: 'Hides the popover and returns a promise after hidden.bs.popover.' },
    { name: 'setContent', description: 'Updates popover content with a map of template selectors to content.' },
    { name: 'show', description: 'Shows the popover and returns a promise after shown.bs.popover.' },
    { name: 'toggle', description: 'Toggles the popover and returns a promise after shown or hidden.' },
    { name: 'toggleEnabled', description: 'Toggles whether the popover can be shown.' },
    { name: 'update', description: 'Updates the popover position.' },
];

const events = [
    { name: 'hide.bs.popover', description: 'Fires immediately when the hide method is called.' },
    { name: 'hidden.bs.popover', description: 'Fires after the popover has been hidden, after CSS transitions complete.' },
    { name: 'inserted.bs.popover', description: 'Fires after show.bs.popover when the popover template is inserted into the DOM.' },
    { name: 'show.bs.popover', description: 'Fires immediately when the show method is called.' },
    { name: 'shown.bs.popover', description: 'Fires when the popover is visible, after CSS transitions complete.' },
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
        { p: { _: 'Popover renders data-bs-toggle="popover" on its wrapper and maps props to Bootstrap Popover options. Raw triggers can also use the native data attributes.' } },
        table(['Attribute', 'Description'], dataAttributes.map(({ name, description }) => [
            { code: { _: name } },
            description,
        ])),
        { h4: { _: 'Popover props' } },
        table(['Prop', 'Type', 'Default', 'Description'], props.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'Via JavaScript' } },
        { p: { _: 'Popover initializes a Bootstrap Popover instance automatically. You can also access the instance from the wrapper element to call methods or listen to events.' } },
        { pre: { _: { code: { _: [
            "const exampleEl = document.getElementById('example')",
            'const popover = new bootstrap.Popover(exampleEl, {',
            "  title: 'Popover title',",
            "  content: 'Popover content',",
            "  trigger: 'click'",
            '})',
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
            "const myPopoverTrigger = document.getElementById('myPopover')",
            "myPopoverTrigger.addEventListener('hidden.bs.popover', () => {",
            '  // Do something when the popover closes.',
            '})',
        ].join('\n') } } } },
    ]);
}

export default com(Usage);
