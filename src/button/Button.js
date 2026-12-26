import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Button(props) {
    const {
        tag = 'button',
        type = 'button',
        role = 'button',
        mode = 'solid',
        theme,
        size,
        block = false,
        disabled = false,
        toggle,
        target,
        ariaExpanded,
        _
    } = props;
    let cssClass = `btn-${mode}`;
    if (theme) {
        cssClass += ` theme-${theme}`;
    }
    if (size) {
        if (size === 'lg') {
            cssClass += ' btn-lg';
        } else if (size === 'sm') {
            cssClass += ' btn-sm';
        } else if (size === 'xs') {
            cssClass += ' btn-xs';
        }
    }
    if (block) {
        cssClass += ' btn-block';
    }
    const disabledProps = {};
    if (disabled === true) {
        cssClass += ' disabled';
        disabledProps.disabled = true;
        disabledProps['aria-disabled'] = 'true';
        disabledProps.tabindex = '-1';
    }
    const extraProps = {
        role
    };
    if (toggle) {
        extraProps['data-bs-toggle'] = toggle;
    }
    if (target) {
        extraProps['data-bs-target'] = target;
    }
    if (ariaExpanded === true) {
        extraProps['aria-expanded'] = 'true';
    }
    if (ariaExpanded === false) {
        extraProps['aria-expanded'] = 'false';
    }
    this.view(()=> {
        if (tag === 'a') {
            const { href } = props;
            if (href) {
                extraProps.href = href;
            }
            return [
                { a: {
                    ...extraProps,
                    ...baseProps(props, { class: cssClass }),
                    ...disabledProps,
                    _
                } }
            ];
        }
        if (tag === 'input') {
            const { value } = props;
            if (value) {
                extraProps.value = value;
            }
            return [
                { input: {
                    type,
                    ...extraProps,
                    ...baseProps(props, { class: cssClass }),
                    ...disabledProps,
                    _
                } }
            ];
        }
        return [
            { button: {
                ...extraProps,
                ...baseProps(props, { class: cssClass }),
                type,
                ...disabledProps,
                _
            } }
        ];
    });
}

export default com(Button);
