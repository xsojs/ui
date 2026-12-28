import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Close(props) {
    const {
        tag = 'button',
        type = 'button',
        href = null,
        target = null,
        rel = null,
        disabled = false,
        dark = false,
        theme = null,
        dismiss = null,
        commandfor = null,
        command = null,
        ariaLabel = 'Close',
        title = null,
        _
    } = props;
    const extraProps = {};
    if (ariaLabel) {
        extraProps['aria-label'] = ariaLabel;
    }
    if (title) {
        extraProps.title = title;
    }
    if (dark) {
        extraProps['data-bs-theme'] = 'dark';
    } else if (theme) {
        extraProps['data-bs-theme'] = theme;
    }
    if (dismiss) {
        extraProps['data-bs-dismiss'] = dismiss;
    }
    if (commandfor) {
        extraProps.commandfor = commandfor;
    }
    if (command) {
        extraProps.command = command;
    }
    let cssClass = 'btn-close';
    if (tag === 'a') {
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
    } else {
        if (tag === 'button' || tag === 'input') {
            extraProps.type = type;
        }
        if (disabled) {
            if (tag === 'button' || tag === 'input') {
                extraProps.disabled = true;
            } else {
                cssClass += ' disabled';
                extraProps['aria-disabled'] = 'true';
            }
        }
    }
    this.view(()=> [
        { [tag]: {
            ...extraProps,
            ...baseProps(props, { class: cssClass }),
            _
        } }
    ]);
}

export default com(Close);
