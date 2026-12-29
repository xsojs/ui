import com from "@xso/com";

import baseProps from "../utils/baseProps";

const StepperItem = com(function StepperItem(props) {
    const {
        tag = 'li',
        role = null,
        href = null,
        target = null,
        rel = null,
        active = false,
        disabled = false,
        theme = null,
        mode = null,
        ariaCurrent = null,
        _
    } = props;
    const tagName = tag || 'li';
    let cssClass = 'stepper-item';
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
    const hasClickHandler = typeof props.onClick === 'function' || typeof props.onclick === 'function';
    const resolvedHref = href === null || href === undefined
        ? (tagName === 'a' ? '#' : null)
        : href;
    if (tagName === 'a' && resolvedHref === '#' && !hasClickHandler) {
        extraProps.onClick = (event) => event.preventDefault();
    }
    if (ariaCurrent !== undefined && ariaCurrent !== null) {
        extraProps['aria-current'] = ariaCurrent === true ? 'step' : ariaCurrent === false ? 'false' : String(ariaCurrent);
    }
    const disabledProps = {};
    if (tagName === 'a') {
        if (resolvedHref !== null && resolvedHref !== undefined) {
            extraProps.href = resolvedHref;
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
});

export default StepperItem;
