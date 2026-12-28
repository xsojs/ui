import com from '@xso/com';
import {Table} from "@xso/ui";

const componentProps = [
    { name: 'tag', type: 'string', default: "'div'", description: 'Element used for the .nav-overflow wrapper.' },
    { name: 'collapseBelow', type: 'number, string', default: '0', description: 'Wrapper width below which all items collapse into the overflow menu. Pass a breakpoint name or a pixel number. 0 disables it.' },
    { name: 'iconPlacement', type: 'string', default: "'start'", description: 'Position of the toggle icon relative to its text: "start" or "end".' },
    { name: 'menuPlacement', type: 'string', default: "'bottom-end'", description: 'Placement passed as data-bs-placement to the overflow menu toggle.' },
    { name: 'menuStrategy', type: 'string', default: "'absolute'", description: 'Positioning strategy passed as data-bs-strategy. Use "fixed" when an overflow ancestor would clip the menu.' },
    { name: 'moreText', type: 'string, boolean', default: "'More'", description: 'Label for the overflow toggle button. Use false or an empty string for an icon-only toggle labeled aria-label="More".' },
    { name: 'moreIcon', type: 'string', default: 'null', description: 'SVG or HTML icon string for the toggle, sanitized before insertion. Uses Bootstrap’s default three-dot icon when omitted.' },
    { name: 'threshold', type: 'number', default: '0', description: 'Minimum number of items to keep visible before showing overflow.' },
];

const options = [
    { name: 'collapseBelow', type: 'number|string', default: '0', description: 'Wrapper width below which all items collapse into the overflow dropdown. Pass a breakpoint name such as "md" to resolve from --bs-breakpoint-{name}, or a number for pixels. 0 disables it.' },
    { name: 'iconPlacement', type: 'string', default: "'start'", description: 'Position of the icon relative to the text in the toggle button: "start" or "end".' },
    { name: 'menuPlacement', type: 'string', default: "'bottom-end'", description: 'Placement of the overflow dropdown menu, passed as data-bs-placement to the menu toggle.' },
    { name: 'menuStrategy', type: 'string', default: "'absolute'", description: 'Positioning strategy for the overflow menu. Use "fixed" when an overflow ancestor would clip the menu.' },
    { name: 'moreText', type: 'string|boolean', default: "'More'", description: 'Text label for the overflow toggle button. Use false or an empty string for an icon-only toggle labeled aria-label="More".' },
    { name: 'moreIcon', type: 'string', default: 'SVG', description: 'SVG or HTML icon for the overflow toggle, passed through the icon content sanitizer. Overridden by a child Icon with overflow: true (data-bs-overflow-icon).' },
    { name: 'threshold', type: 'number', default: '0', description: 'Minimum number of items to keep visible before showing overflow.' },
];

const methods = [
    { name: 'dispose', description: 'Destroys the instance and restores items to their original positions.' },
    { name: 'getInstance', description: 'Gets the nav overflow instance associated with a DOM element.' },
    { name: 'getOrCreateInstance', description: 'Gets the nav overflow instance associated with a DOM element or creates a new one.' },
    { name: 'update', description: 'Manually recalculates which items should overflow. Called automatically on resize.' },
];

const events = [
    { name: 'update.bs.navoverflow', description: 'Fires when the overflow calculation is updated on resize or manual update.' },
    { name: 'overflow.bs.navoverflow', description: 'Fires when items are moved to the overflow menu. Event includes overflowCount and visibleCount.' },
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
        { h4: { _: 'Subcomponents' } },
        { p: { _: 'For custom toggle markup, set overflow to true on Nav.Item, use Button with navLink and navOverflowToggle, and use Nav.Overflow.Icon and Nav.Overflow.Menu. Nav.Overflow.Icon renders span.nav-overflow-icon and Nav.Overflow.Menu renders div.nav-overflow-menu.menu.' } },
        { h4: { _: 'Via data attributes' } },
        { p: { _: 'Nav.Overflow renders the wrapper with data-bs-toggle="nav-overflow" and initializes a Bootstrap NavOverflow plugin instance from props. Pass the wrapper, not the Nav inside it, when initializing manually.' } },
        { h4: { _: 'Component props' } },
        table(['Prop', 'Type', 'Default', 'Description'], componentProps.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'Via JavaScript' } },
        { p: { _: 'Nav.Overflow initializes a Bootstrap NavOverflow plugin instance automatically. You can also create one manually from the wrapper element.' } },
        { pre: { _: { code: { _: [
            "const wrapperElement = document.querySelector('.nav-overflow')",
            'const navOverflow = new bootstrap.NavOverflow(wrapperElement, {',
            "  moreText: 'More',",
            '  threshold: 2',
            '})',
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
            "const myNav = document.getElementById('myNav')",
            "myNav.addEventListener('overflow.bs.navoverflow', event => {",
            '  console.log(`${event.overflowCount} items moved to overflow`)',
            '  console.log(`${event.visibleCount} items still visible`)',
            '})',
        ].join('\n') } } } },
    ]);
}

export default com(Usage);
