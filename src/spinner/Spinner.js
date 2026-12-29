import com from "@xso/com";

import baseProps from "../utils/baseProps";

const Spinner = com(function Spinner(props) {
    const {
        tag = 'span',
        type = 'border',
        grow = false,
        size = null,
        theme = null,
        mode = null,
        width = null,
        height = null,
        label = 'Loading…',
        ariaHidden = false,
        role = null,
        _
    } = props;
    const tagName = tag || 'span';
    const growSpinner = grow || type === 'grow';
    let cssClass = growSpinner ? 'spinner-grow' : 'spinner-border';
    if (size === 'sm' || size === 'small') {
        cssClass += ' spinner-sm';
    }
    const variant = theme || mode;
    if (variant) {
        cssClass += ` fg-${variant}`;
    }
    const extraProps = {};
    if (ariaHidden === true) {
        extraProps['aria-hidden'] = 'true';
    } else {
        const roleValue = role || 'status';
        extraProps.role = roleValue;
    }
    if (role && ariaHidden === true) {
        extraProps.role = role;
    }
    const style = {};
    if (width !== null && width !== undefined) {
        style.width = typeof width === 'number' ? `${width}px` : width;
    }
    if (height !== null && height !== undefined) {
        style.height = typeof height === 'number' ? `${height}px` : height;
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
    let content = _;
    if (content === undefined || content === null) {
        if (!ariaHidden && label) {
            content = { span: { class: 'visually-hidden', _: label } };
        }
    }
    this.view(()=> [
        { [tagName]: {
            ...extraProps,
            ...baseProps(renderProps, { class: cssClass }),
            _: content
        } }
    ]);
});

export default Spinner;
