import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Link(props) {
    const {
        role,
        href,
        active = false,
        disabled = false,
        menuToggle = false,
        ariaCurrent,
        ariaExpanded,
        _
    } = props;
    let cssClass = 'nav-link';
    if (active) {
        cssClass += ' active';
    }
    if (disabled) {
        cssClass += ' disabled';
    }
    const extraProps = { };
    if (role) {
        extraProps.role = role;
    }
    if (ariaCurrent) {
        extraProps['aria-current'] = ariaCurrent;
    }
    if (ariaExpanded === true) {
        extraProps['aria-expanded'] = 'true';
    }
    if (ariaExpanded === false) {
        extraProps['aria-expanded'] = 'false';
    }
    if (menuToggle === true) {
        extraProps['data-bs-toggle'] = 'menu';
        if (ariaExpanded !== true && ariaExpanded !== false) {
            extraProps['aria-expanded'] = 'false';
        }
    }
    if (href) {
        extraProps['href'] = href;
    }
    this.view(()=> [
        { a: {
            ...extraProps,
            ...baseProps(props, { class: cssClass }),
            _
        } }
    ]);
}

export default com(Link);
