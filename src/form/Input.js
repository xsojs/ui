import com from "@xso/com";

import baseProps from "../utils/baseProps";
import generateID from "../utils/generateID";
import Group from "./InputGroup";

const Input = com(function Input(props) {
    const {
        id = 'input_'+ generateID(), placeholder = null,
        type = 'text', size, theme = null,
        ariaLabel = null, ariaDescribedBy = null,
        rows = null,
        value, name,
        disabled = false, readonly = false, required = false,
        checked = false, multiple = false,
        autocomplete = null, inputmode = null,
        min = null, max = null, step = null,
        list = null, accept = null, pattern = null,
        plaintext = false, ghost = false, color = false, caret = false,
        switch: isSwitch = false,
    } = props;
    const modeSize = (size === 'lg' || size === 'large') ? 'lg'
        : (size === 'sm' || size === 'small') ? 'sm' : null;
    let cssClass = '';
    if (type === 'checkbox') {
        if (isSwitch) {
            cssClass = '';
        } else {
            cssClass = 'check';
            if (modeSize) {
                cssClass += ` check-${modeSize}`;
            }
            if (theme) {
                cssClass += ` theme-${theme}`;
            }
        }
    } else if (type === 'radio') {
        cssClass = 'radio';
        if (modeSize) {
            cssClass += ` radio-${modeSize}`;
        }
        if (theme) {
            cssClass += ` theme-${theme}`;
        }
    } else if (type === 'range') {
        cssClass = 'form-range-input';
    } else if (ghost) {
        cssClass = 'form-ghost';
    } else if (plaintext) {
        cssClass = 'form-control-plaintext';
        if (modeSize) {
            cssClass += ` form-control-${modeSize}`;
        }
    } else {
        cssClass = 'form-control';
        if (modeSize) {
            cssClass += ` form-control-${modeSize}`;
        }
        if (color || type === 'color') {
            cssClass += ' form-control-color';
        }
        if (caret) {
            cssClass += ' form-control-caret';
        }
    }
    const commonProps = { id };
    if (placeholder !== null && placeholder !== undefined) {
        commonProps.placeholder = placeholder;
    }
    if (ariaLabel) {
        commonProps['aria-label'] = ariaLabel;
    }
    if (ariaDescribedBy) {
        commonProps['aria-describedby'] = ariaDescribedBy;
    }
    if (value !== undefined && value !== null) {
        commonProps.value = value;
    }
    if (name) {
        commonProps.name = name;
    }
    if (disabled) {
        commonProps.disabled = true;
    }
    if (readonly) {
        commonProps.readonly = true;
    }
    if (required) {
        commonProps.required = true;
    }
    if (checked) {
        commonProps.checked = true;
    }
    if (multiple) {
        commonProps.multiple = true;
    }
    if (autocomplete) {
        commonProps.autocomplete = autocomplete;
    }
    if (inputmode) {
        commonProps.inputmode = inputmode;
    }
    if (min !== null && min !== undefined) {
        commonProps.min = min;
    }
    if (max !== null && max !== undefined) {
        commonProps.max = max;
    }
    if (step !== null && step !== undefined) {
        commonProps.step = step;
    }
    if (list) {
        commonProps.list = list;
    }
    if (accept) {
        commonProps.accept = accept;
    }
    if (pattern) {
        commonProps.pattern = pattern;
    }
    if (isSwitch) {
        commonProps.role = 'switch';
        commonProps.switch = true;
    }
    if (type === 'textarea' && rows !== null && rows !== undefined) {
        commonProps.rows = rows;
    }
    this.view(()=> {
        if (type === 'textarea') {
            return { textarea: {
                ...commonProps,
                ...baseProps(props, { class: cssClass.trim() })
            } };
        }
        return { input: {
            type,
            ...commonProps,
            ...baseProps(props, { class: cssClass.trim() })
        } };
    });
});

Input.Group = Group;

export default Input;
