import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'Menu styles use CSS variables for sizing, positioning, colors, item padding, divider spacing, and icons. Set variables on Menu or through style to customize a menu. Item-specific variables such as --bs-menu-item-border-radius can be set on menu items.' } },
    ]);
}

export default com(Css);
