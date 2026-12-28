import com from "@xso/com";

import Button from "../button/Button";

import TogglerIcon from "./NavbarTogglerIcon";

const NavbarToggler = com(function NavbarToggler(props) {
    const {
        target = null,
        controls = null,
        toggle = 'drawer',
        label = 'Toggle navigation',
        icon = true,
        class: extraClass = null,
        _,
        ...buttonProps
    } = props;
    const ariaControls = controls || (
        typeof target === 'string' && target.startsWith('#') ? target.substring(1) : null
    );
    const content = _ !== undefined && _ !== null
        ? _
        : (icon ? { [TogglerIcon]: {} } : null);
    this.view(()=> [
        { [Button]: {
            ...buttonProps,
            icon: true,
            class: extraClass ? `navbar-toggler ${extraClass}` : 'navbar-toggler',
            toggle,
            target,
            ariaLabel: buttonProps.ariaLabel || label,
            ariaControls,
            _: content,
        } }
    ]);
});

export default NavbarToggler;
