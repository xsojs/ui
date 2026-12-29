import com from '@xso/com';
import {Table} from "@xso/ui";

const dataAttributes = [
    { name: 'data-bs-toggle="tooltip"', description: 'Rendered automatically by Tooltip to identify and initialize the tooltip trigger.' },
    { name: 'data-bs-title', description: 'Text or HTML shown in the tooltip body.' },
    { name: 'data-bs-placement', description: 'Where to place the tooltip: top, right, bottom, left, or responsive values such as top md:right lg:bottom.' },
    { name: 'data-bs-trigger', description: 'How the tooltip opens: hover, focus, click, manual, or a combination.' },
    { name: 'data-bs-custom-class', description: 'Extra class names added to the tooltip for theming.' },
    { name: 'data-bs-html', description: 'When true, allows HTML in the title.' },
];

const props = [
    { name: 'tag', type: 'string', default: "'span'", description: 'Element used for the trigger wrapper. It receives data-bs-toggle="tooltip" and defaults to .d-inline-block.' },
    { name: 'title', type: 'string, element, function', default: 'null', description: 'Tooltip content. Zero-length titles never display.' },
    { name: 'placement', type: 'string, function', default: "'top'", description: 'Placement such as top, right, bottom, left, or responsive values such as top md:right lg:bottom.' },
    { name: 'trigger', type: 'string', default: "'hover focus'", description: 'Trigger combination: hover, focus, click, manual, or a space-separated combination.' },
    { name: 'container', type: 'string, element, false', default: 'false', description: 'Appends the tooltip to a specific element, such as "body" or ".dialog-body".' },
    { name: 'html', type: 'boolean', default: 'false', description: 'Allows HTML in the title. Use only with trusted content.' },
    { name: 'animation', type: 'boolean', default: 'true', description: 'Applies a fade transition to the tooltip. Set false for instant display.' },
    { name: 'customClass', type: 'string, function', default: "''", description: 'Adds classes to the tooltip when shown.' },
    { name: 'delay', type: 'number, object', default: '0', description: 'Delay showing and hiding in milliseconds, or an object with show and hide values.' },
    { name: 'offset', type: 'array, string, function', default: '[0, 6]', description: 'Offset of the tooltip relative to its trigger.' },
    { name: 'fallbackPlacements', type: 'array', default: "['top', 'right', 'bottom', 'left']", description: 'Ordered fallback placements used when the preferred placement does not fit.' },
    { name: 'boundary', type: 'string, element', default: "'clippingParents'", description: 'Overflow constraint boundary for positioning.' },
    { name: 'selector', type: 'string, false', default: 'false', description: 'Delegates tooltips to matching descendants when provided.' },
    { name: 'template', type: 'string', default: 'Bootstrap template', description: 'Base HTML template for the tooltip.' },
    { name: 'sanitize', type: 'boolean', default: 'true', description: 'Enables content sanitization for template and title.' },
    { name: 'sanitizeFn', type: 'function, null', default: 'null', description: 'Custom sanitization function.' },
    { name: 'allowList', type: 'object', default: 'Default allowlist', description: 'Allowed tags and attributes for the content sanitizer.' },
    { name: 'floatingConfig', type: 'object, function, null', default: 'null', description: 'Custom Floating UI configuration merged with Bootstrap defaults.' },
    { name: 'tabindex', type: 'number, string', default: 'null', description: 'Tab index for the trigger wrapper, useful for wrapping disabled triggers.' },
    { name: 'ariaLabel', type: 'string', default: 'null', description: 'Accessible label for the trigger wrapper.' },
];

const methods = [
    { name: 'disable', description: 'Prevents the tooltip from being shown until re-enabled.' },
    { name: 'dispose', description: 'Hides and destroys the tooltip instance.' },
    { name: 'enable', description: 'Allows the tooltip to be shown.' },
    { name: 'getInstance', description: 'Gets the tooltip instance associated with a DOM element.' },
    { name: 'getOrCreateInstance', description: 'Gets the tooltip instance or creates a new one.' },
    { name: 'hide', description: 'Hides the tooltip and returns a promise after hidden.bs.tooltip.' },
    { name: 'setContent', description: 'Updates tooltip content with a map of template selectors to content.' },
    { name: 'show', description: 'Shows the tooltip and returns a promise after shown.bs.tooltip.' },
    { name: 'toggle', description: 'Toggles the tooltip and returns a promise after shown or hidden.' },
    { name: 'toggleEnabled', description: 'Toggles whether the tooltip can be shown.' },
    { name: 'update', description: 'Updates the tooltip position.' },
];

const events = [
    { name: 'hide.bs.tooltip', description: 'Fires immediately when the hide method is called.' },
    { name: 'hidden.bs.tooltip', description: 'Fires after the tooltip has been hidden, after CSS transitions complete.' },
    { name: 'inserted.bs.tooltip', description: 'Fires after show.bs.tooltip when the tooltip template is inserted into the DOM.' },
    { name: 'show.bs.tooltip', description: 'Fires immediately when the show method is called.' },
    { name: 'shown.bs.tooltip', description: 'Fires when the tooltip is visible, after CSS transitions complete.' },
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
        { p: { _: 'Tooltip renders data-bs-toggle="tooltip" on its wrapper and maps props to Bootstrap Tooltip options. Raw triggers can also use the native data attributes. For security, sanitize, sanitizeFn, and allowList cannot be supplied through data attributes.' } },
        table(['Attribute', 'Description'], dataAttributes.map(({ name, description }) => [
            { code: { _: name } },
            description,
        ])),
        { h4: { _: 'Tooltip props' } },
        table(['Prop', 'Type', 'Default', 'Description'], props.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'Via JavaScript' } },
        { p: { _: 'Tooltip initializes a Bootstrap Tooltip instance automatically. You can also access the instance from the wrapper element to call methods or listen to events.' } },
        { pre: { _: { code: { _: [
            "const exampleEl = document.getElementById('example')",
            'const tooltip = new bootstrap.Tooltip(exampleEl, {',
            "  title: 'Tooltip title',",
            "  placement: 'top'",
            '})',
        ].join('\n') } } } },
        { h4: { _: 'Delegated tooltips' } },
        { p: { _: 'To enable tooltips on many triggers at once, including elements added to the DOM later, initialize a single instance on a parent element with a selector option. Matching descendants get tooltips without re-initializing.' } },
        { pre: { _: { code: { _: [
            'const tooltip = new bootstrap.Tooltip(document.body, {',
            "  selector: '[data-bs-toggle=\"tooltip\"]'",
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
            "const myTooltipEl = document.getElementById('myTooltip')",
            'const tooltip = bootstrap.Tooltip.getOrCreateInstance(myTooltipEl)',
            "myTooltipEl.addEventListener('hidden.bs.tooltip', () => {",
            '  // Do something when the tooltip is hidden.',
            '})',
            'tooltip.hide()',
        ].join('\n') } } } },
        { h4: { _: 'Dependencies' } },
        { p: { _: 'The Tooltip plugin requires Floating UI for positioning, which is included in the Bootstrap bundle. When using Bootstrap as a module, include Floating UI separately.' } },
    ]);
}

export default com(Usage);
