import com from '@xso/com';

const options = [
    { name: 'autoClose', type: 'boolean, string', default: 'true', description: 'Controls which clicks close the menu: true, false, inside, or outside.' },
    { name: 'placement', type: 'string', default: "'bottom-start'", description: 'Placement of the menu, including responsive prefixes.' },
    { name: 'offset', type: 'array, string', default: '[0, 2]', description: 'Offset of the menu relative to its target.' },
    { name: 'reference', type: 'string, element', default: "'toggle'", description: 'Element used as the positioning reference.' },
    { name: 'container', type: 'string, element, boolean', default: 'false', description: 'Appends the menu to a specific element when shown.' },
    { name: 'submenuTrigger', type: 'string', default: "'both'", description: 'How submenus open: click, hover, or both.' },
];

const methods = [
    { name: 'dispose', description: 'Destroys an element’s menu.' },
    { name: 'getInstance', description: 'Gets the menu instance associated with a DOM element.' },
    { name: 'getOrCreateInstance', description: 'Gets the menu instance associated with a DOM element or creates a new one.' },
    { name: 'hide', description: 'Hides the menu.' },
    { name: 'show', description: 'Shows the menu.' },
    { name: 'toggle', description: 'Toggles the menu.' },
    { name: 'update', description: 'Updates the position of the menu.' },
];

function Usage() {
    this.view(() => [
        { h3: { _: 'Usage' } },
        { h4: { _: 'Via data attributes' } },
        { p: { _: 'Set toggle to menu on Button to add data-bs-toggle="menu". The menu plugin toggles the show class on the target .menu element.' } },
        { table: { class: 'table', _: [
            { thead: { _: { tr: { _: [
                { th: { scope: 'col', _: 'Attribute' } },
                { th: { scope: 'col', _: 'Description' } },
            ] } } } },
            { tbody: { _: { tr: { _: [
                { td: { _: { code: { _: 'data-bs-toggle="menu"' } } } },
                { td: { _: 'Initializes the menu on the trigger and wires global close behavior.' } },
            ] } } } },
        ] } },
        { h4: { _: 'Via JavaScript' } },
        { p: { _: 'Menus require data-bs-toggle="menu" on the trigger even when using JavaScript. Get the instance from the trigger and call show, hide, or toggle.' } },
        { pre: { _: { code: { _: [
            "const menuToggleEl = document.querySelector('#myMenuToggle');",
            'const menu = bootstrap.Menu.getOrCreateInstance(menuToggleEl);',
            'menu.show();',
            'menu.hide();',
            'menu.toggle();',
        ].join('\n') } } } },
        { h4: { _: 'Options' } },
        { table: { class: 'table', _: [
            { thead: { _: { tr: { _: [
                { th: { scope: 'col', _: 'Name' } },
                { th: { scope: 'col', _: 'Type' } },
                { th: { scope: 'col', _: 'Default' } },
                { th: { scope: 'col', _: 'Description' } },
            ] } } } },
            { tbody: { _: options.map(({ name, type, default: defaultValue, description }) => ({
                tr: { _: [
                    { td: { _: { code: { _: name } } } },
                    { td: { _: type } },
                    { td: { _: { code: { _: defaultValue } } } },
                    { td: { _: description } },
                ] }
            })) } },
        ] } },
        { h4: { _: 'Methods' } },
        { table: { class: 'table', _: [
            { thead: { _: { tr: { _: [
                { th: { scope: 'col', _: 'Method' } },
                { th: { scope: 'col', _: 'Description' } },
            ] } } } },
            { tbody: { _: methods.map(({ name, description }) => ({
                tr: { _: [
                    { td: { _: { code: { _: name } } } },
                    { td: { _: description } },
                ] }
            })) } },
        ] } },
        { h4: { _: 'Events' } },
        { p: { _: 'Menu events fire on the toggling element and bubble up: hide.bs.menu, hidden.bs.menu, show.bs.menu, and shown.bs.menu.' } },
    ]);
}

export default com(Usage);
