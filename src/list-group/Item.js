import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Item(props) {
    const {
        tag = 'li',
        type = 'button',
        href = null,
        target = null,
        rel = null,
        active = false,
        disabled = false,
        action = null,
        role = null,
        toggle = null,
        ariaControls = null,
        ariaSelected = null,
        theme = null,
        mode = null,
        ariaCurrent = null,
        _
    } = props;
    const tagName = tag || 'li';
    const isAction = action === null || action === undefined
        ? (tagName === 'a' || tagName === 'button')
        : Boolean(action);
    let cssClass = 'list-group-item';
    if (isAction) {
        cssClass += ' list-group-item-action';
    }
    if (active) {
        cssClass += ' active';
    }
    const variant = theme || mode;
    if (variant) {
        cssClass += ` theme-${variant}`;
    }
    const extraProps = {};
    if (role) {
        extraProps.role = role;
    }
    if (toggle) {
        extraProps['data-bs-toggle'] = toggle;
    }
    if (ariaControls) {
        extraProps['aria-controls'] = ariaControls;
    }
    if (ariaSelected !== undefined && ariaSelected !== null) {
        extraProps['aria-selected'] = ariaSelected === true ? 'true' : ariaSelected === false ? 'false' : String(ariaSelected);
    }
    if (ariaCurrent !== undefined && ariaCurrent !== null) {
        extraProps['aria-current'] = ariaCurrent === true ? 'true' : ariaCurrent === false ? 'false' : String(ariaCurrent);
    }
    const disabledProps = {};
    if (tagName === 'button') {
        extraProps.type = type;
        if (disabled) {
            disabledProps.disabled = true;
        }
    } else if (tagName === 'a') {
        if (href !== null && href !== undefined) {
            extraProps.href = href;
        }
        if (target) {
            extraProps.target = target;
        }
        if (rel) {
            extraProps.rel = rel;
        }
        if (disabled) {
            cssClass += ' disabled';
            extraProps['aria-disabled'] = 'true';
            extraProps.tabindex = -1;
        }
    } else if (disabled) {
        cssClass += ' disabled';
        extraProps['aria-disabled'] = 'true';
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

export default com(Item);
