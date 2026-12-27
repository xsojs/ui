import com from "@xso/com";

import baseProps from "../../utils/baseProps";
import generateID from "../../utils/generateID";

import Option from "./Option";

const Select = com(function Select(props) {
    const {
        id = 'select_'+ generateID(), placeholder,
        size = null, selectSize = null,
        multiple = false, disabled = false, required = false,
        ariaLabel = null, ariaDescribedBy = null,
        _
    } = props;
    let cssClass = 'form-control';
    if (size === 'lg' || size === 'large') {
        cssClass += ' form-control-lg';
    } else if (size === 'sm' || size === 'small') {
        cssClass += ' form-control-sm';
    }
    const extraProps = { id };
    if (placeholder !== null && placeholder !== undefined) {
        extraProps.placeholder = placeholder;
    }
    if (multiple) {
        extraProps.multiple = true;
    }
    if (disabled) {
        extraProps.disabled = true;
    }
    if (required) {
        extraProps.required = true;
    }
    if (selectSize !== null && selectSize !== undefined) {
        extraProps.size = selectSize;
    }
    if (ariaLabel) {
        extraProps['aria-label'] = ariaLabel;
    }
    if (ariaDescribedBy) {
        extraProps['aria-describedby'] = ariaDescribedBy;
    }
    this.view(()=> [
        { select: {
            ...extraProps,
            ...baseProps(props, { class: cssClass }),
            _
        } }
    ]);
});

Select.Option = Option;

export default Select;
