import com from "@xso/com";

import baseProps from "../utils/baseProps";

const Placeholder = com(function Placeholder(props) {
    const {
        tag = 'span',
        size = null,
        width = null,
        height = null,
        theme = null,
        mode = null,
        background = null,
        disabled = false,
        ariaHidden = true,
        ariaDisabled = null,
        _
    } = props;
    const tagName = tag || 'span';
    let cssClass = 'placeholder';
    if (size === 'xs' || size === 'extra-small' || size === 'extraSmall') {
        cssClass += ' placeholder-xs';
    } else if (size === 'sm' || size === 'small') {
        cssClass += ' placeholder-sm';
    } else if (size === 'lg' || size === 'large') {
        cssClass += ' placeholder-lg';
    }
    const variant = theme || mode;
    if (variant) {
        cssClass += ` bg-${variant}`;
    }
    if (disabled) {
        cssClass += ' disabled';
    }
    const extraProps = {};
    if (ariaHidden !== null && ariaHidden !== undefined) {
        extraProps['aria-hidden'] = ariaHidden === true ? 'true' : ariaHidden === false ? 'false' : String(ariaHidden);
    }
    let ariaDisabledValue = ariaDisabled;
    if (disabled && (ariaDisabledValue === null || ariaDisabledValue === undefined)) {
        ariaDisabledValue = true;
    }
    if (ariaDisabledValue !== null && ariaDisabledValue !== undefined) {
        extraProps['aria-disabled'] = ariaDisabledValue === true ? 'true' : ariaDisabledValue === false ? 'false' : String(ariaDisabledValue);
    }
    const style = {};
    if (width !== null && width !== undefined) {
        style.width = typeof width === 'number' ? `${width}px` : width;
    }
    if (height !== null && height !== undefined) {
        style.height = typeof height === 'number' ? `${height}px` : height;
    }
    if (background !== null && background !== undefined) {
        style.backgroundColor = background;
    }
    let mergedStyle = props.style;
    if (Object.keys(style).length > 0) {
        if (typeof mergedStyle === 'string') {
            mergedStyle = mergedStyle + '; ' + Object.entries(style)
                .map(([key, value]) => `${key}: ${value};`)
                .join(' ');
        } else {
            mergedStyle = {
                ...(mergedStyle || {}),
                ...style,
            };
        }
    }
    const renderProps = { ...props };
    if (mergedStyle !== undefined) {
        renderProps.style = mergedStyle;
    }
    this.view(()=> [
        { [tagName]: {
            ...extraProps,
            ...baseProps(renderProps, { class: cssClass }),
            _
        } }
    ]);
});

export default Placeholder;
