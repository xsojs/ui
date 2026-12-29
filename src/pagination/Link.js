import com from "@xso/com";

import baseProps from "../utils/baseProps";

const Link = com(function Link(props) {
    const {
        tag = 'a',
        type = 'button',
        href = '#',
        active = false,
        disabled = false,
        ariaCurrent = null,
        ariaLabel = null,
        target = null,
        rel = null,
        _
    } = props;
    const tagName = tag || 'a';
    let cssClass = 'page-link';
    if (active) {
        cssClass += ' active';
    }
    if (disabled) {
        cssClass += ' disabled';
    }
    const extraProps = {};
    const hasClickHandler = typeof props.onClick === 'function' || typeof props.onclick === 'function';
    if (!hasClickHandler && tagName === 'a' && href === '#') {
        extraProps.onClick = (event) => event.preventDefault();
    }
    if (ariaLabel) {
        extraProps['aria-label'] = ariaLabel;
    }
    if (ariaCurrent !== undefined && ariaCurrent !== null) {
        extraProps['aria-current'] = ariaCurrent === true ? 'page' : ariaCurrent === false ? 'false' : String(ariaCurrent);
    } else if (active) {
        extraProps['aria-current'] = 'page';
    }
    const disabledProps = {};
    if (tagName === 'a') {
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
            extraProps['aria-disabled'] = 'true';
            extraProps.tabindex = -1;
        }
    } else if (tagName === 'button') {
        extraProps.type = type;
        if (disabled) {
            disabledProps.disabled = true;
        }
    } else if (disabled) {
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
});

export default Link;
