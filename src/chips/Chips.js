import com from "@xso/com";
import {isArray, isFunction, isObject, isString} from "@xso/utils";

import baseProps from "../utils/baseProps";
import IconBase from "../icon/Icon";

import Icon from "./Icon";
import Image from "./Image";
import Dismiss from "./Dismiss";

const defaultIconPath = 'M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6';

function ChipComponent(props) {
    const {
        tag = null,
        type = 'button',
        href = null,
        target = null,
        rel = null,
        theme = null,
        active = false,
        disabled = false,
        icon = null,
        image = null,
        src = null,
        alt = '',
        dismissible = false,
        dismiss = null,
        dismissLabel = 'Remove',
        dismissIcon = null,
        onDismiss = null,
        ariaLabel = null,
        ariaPressed = null,
        ariaCurrent = null,
        role = null,
        title = null,
        _
    } = props;
    const tagName = tag || (href !== null && href !== undefined ? 'a' : 'span');
    let cssClass = 'chip';
    if (theme) {
        cssClass += ` theme-${theme}`;
    }
    if (active) {
        cssClass += ' active';
    }
    const extraProps = {};
    if (role) {
        extraProps.role = role;
    }
    if (ariaLabel) {
        extraProps['aria-label'] = ariaLabel;
    }
    if (ariaPressed !== null && ariaPressed !== undefined) {
        extraProps['aria-pressed'] = ariaPressed === true ? 'true' : ariaPressed === false ? 'false' : String(ariaPressed);
    }
    if (ariaCurrent !== null && ariaCurrent !== undefined) {
        extraProps['aria-current'] = ariaCurrent === true ? 'true' : ariaCurrent === false ? 'false' : String(ariaCurrent);
    }
    if (title) {
        extraProps.title = title;
    }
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
            cssClass += ' disabled';
            extraProps['aria-disabled'] = 'true';
            extraProps.tabindex = -1;
        }
    } else if (tagName === 'button') {
        extraProps.type = type;
        if (disabled) {
            extraProps.disabled = true;
        }
    } else if (disabled) {
        cssClass += ' disabled';
        extraProps['aria-disabled'] = 'true';
    }
    const children = [];
    if (src !== null && src !== undefined) {
        children.push({ [Image]: { src, alt } });
    } else if (image !== null && image !== undefined) {
        if (isString(image)) {
            children.push({ [Image]: { src: image, alt } });
        } else if (isObject(image)) {
            children.push({ [Image]: { ...image } });
        }
    }
    if (icon !== null && icon !== undefined && icon !== false) {
        const iconNode = icon === true
            ? { [IconBase]: { _: { path: { d: defaultIconPath } } } }
            : icon;
        children.push({ [Icon]: { _: iconNode } });
    }
    if (isArray(_)) {
        children.push(..._);
    } else if (_ !== undefined && _ !== null) {
        children.push(_);
    }
    const dismissValue = dismissible || dismiss;
    if (dismissValue) {
        const dismissProps = {};
        if (isObject(dismissValue)) {
            Object.assign(dismissProps, dismissValue);
        }
        if (dismissLabel && dismissProps.label === undefined) {
            dismissProps.label = dismissLabel;
        }
        if (dismissIcon && dismissProps.icon === undefined) {
            dismissProps.icon = dismissIcon;
        }
        if (isFunction(onDismiss) && dismissProps.onDismiss === undefined) {
            dismissProps.onDismiss = onDismiss;
        }
        if (disabled) {
            dismissProps.disabled = true;
        }
        children.push({ [Dismiss]: dismissProps });
    }
    this.view(()=> [
        { [tagName]: {
            ...extraProps,
            ...baseProps(props, { class: cssClass }),
            _: children
        } }
    ]);
}

const Chips = com(ChipComponent);

Chips.Icon = Icon;
Chips.Image = Image;
Chips.Dismiss = Dismiss;

export default Chips;
