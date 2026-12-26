import com from '@xso/com';

const keys = [
    { key: '↓ / ↑', action: 'Navigate to next or previous menu item' },
    { key: '→', action: 'Enter submenu (or ← in RTL)' },
    { key: '←', action: 'Exit submenu and return to parent (or → in RTL)' },
    { key: 'Enter / Space', action: 'Activate focused item or open submenu' },
    { key: 'Esc', action: 'Close the current submenu or menu and return focus to its trigger' },
    { key: 'Home / End', action: 'Jump to first or last menu item' },
    { key: 'Tab / Shift+Tab', action: 'Move through controls in order' },
];

function Accessibility() {
    this.view(() => [
        { h3: { _: 'Accessibility' } },
        { p: { _: 'Bootstrap menus are generic and can contain links, buttons, forms, and other custom content. Bootstrap does not automatically add WAI-ARIA menu roles; add the roles and aria attributes appropriate for your use case. Submenu triggers are an exception: Bootstrap adds aria-haspopup and keeps aria-expanded in sync.' } },
        { h4: { _: 'Keyboard navigation' } },
        { p: { _: 'Menus include keyboard support for moving between items and submenus. Native form controls keep their own arrow key behavior.' } },
        { table: { class: 'table', _: [
            { thead: { _: { tr: { _: [
                { th: { scope: 'col', _: 'Key' } },
                { th: { scope: 'col', _: 'Action' } },
            ] } } } },
            { tbody: { _: keys.map(({ key, action }) => ({
                tr: { _: [
                    { td: { _: { code: { _: key } } } },
                    { td: { _: action } },
                ] }
            })) } },
        ] } },
    ]);
}

export default com(Accessibility);
