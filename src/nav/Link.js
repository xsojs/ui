import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Link(props) {
    const {
        tag = 'a',
        type = 'button',
        role,
        href = '#',
        active = false,
        disabled = false,
        menuToggle = false,
        toggle = null,
        target = null,
        ariaCurrent,
        ariaExpanded,
        ariaHasPopup,
        ariaControls,
        ariaSelected,
        ariaLabel,
        _
    } = props;
    const tagName = tag || 'a';
    let cssClass = 'nav-link';
    if (active) {
        cssClass += ' active';
    }
    const extraProps = {};
    const hasClickHandler = typeof props.onClick === 'function' || typeof props.onclick === 'function';
    if (!hasClickHandler && tagName === 'a' && href === '#') {
        extraProps.onClick = (event) => event.preventDefault();
    }
    if (role) {
        extraProps.role = role;
    }
    if (ariaLabel) {
        extraProps['aria-label'] = ariaLabel;
    }
    if (ariaCurrent !== undefined && ariaCurrent !== null && ariaCurrent !== false) {
        extraProps['aria-current'] = ariaCurrent === true ? 'page' : String(ariaCurrent);
    }
    if (ariaExpanded === true) {
        extraProps['aria-expanded'] = 'true';
    } else if (ariaExpanded === false) {
        extraProps['aria-expanded'] = 'false';
    }
    if (ariaHasPopup !== undefined && ariaHasPopup !== null) {
        extraProps['aria-haspopup'] = ariaHasPopup === true ? 'true' : ariaHasPopup === false ? 'false' : String(ariaHasPopup);
    }
    if (ariaControls) {
        extraProps['aria-controls'] = ariaControls;
    }
    if (ariaSelected !== undefined && ariaSelected !== null) {
        extraProps['aria-selected'] = ariaSelected === true ? 'true' : ariaSelected === false ? 'false' : String(ariaSelected);
    }
    const toggleValue = toggle || (menuToggle === true ? 'menu' : null);
    if (toggleValue) {
        extraProps['data-bs-toggle'] = toggleValue;
    }
    if (target) {
        extraProps['data-bs-target'] = target;
    }
    if (menuToggle === true && ariaExpanded !== true && ariaExpanded !== false) {
        extraProps['aria-expanded'] = 'false';
    }
    const disabledProps = {};
    if (tagName === 'button') {
        extraProps.type = type;
        if (disabled) {
            disabledProps.disabled = true;
        }
    } else if (tagName === 'a') {
        if (href) {
            extraProps.href = href;
        }
        if (disabled) {
            cssClass += ' disabled';
            extraProps['aria-disabled'] = 'true';
            extraProps.tabindex = -1;
        }
    } else {
        if (href) {
            extraProps.href = href;
        }
        if (disabled) {
            cssClass += ' disabled';
            extraProps['aria-disabled'] = 'true';
        }
    }
    this.view(()=> [
        { [tagName]: {
            ...extraProps,
            ...baseProps(props, { class: cssClass }),
            ...disabledProps,
            _
        } }
    ]);
}

export default com(Link);
