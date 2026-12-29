import com from "@xso/com";
import {isArray} from "@xso/utils";
import baseProps from "../../utils/baseProps";
import generateID from "../../utils/generateID";

import Option from "./Option";

const Select = com(function Select(props) {
    const {
        id = 'select_'+ generateID(), placeholder,
        size = null, selectSize = null,
        multiple = false, disabled = false, required = false,
        ariaLabel = null, ariaDescribedBy = null,
        value, _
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
    const ref = this.ref();
    this.value = function() {
        if (arguments.length > 0) {
            const newValue = arguments[0];
            const event = new Event('change');
            if (multiple) {
                for (let i = 0; i < ref.current.length; i++) {
                    if (isArray(newValue) && newValue.find(v => v == ref.current[i].value)) {
                        ref.current[i].selected = true;
                    } else {
                        ref.current[i].selected = false;
                    }
                }
                ref.current.dispatchEvent(event);
                return;
            }
            if (newValue) {
                ref.current.value = newValue;
            } else {
                ref.current.selectedIndex = 0;
            }
            ref.current.dispatchEvent(event);
            return;
        };
        if (!ref.current) {
            return value;
        }
        if (multiple) {
            const values = [];
            for (let i = 0; i < ref.current.length; i++) {
                if (ref.current[i].selected) {
                    values.push(ref.current[i].value);
                }
            }
            return values;
        }
        return ref.current.value;
    };
    this.view(()=> [
        ref.set({ select: {
            ...extraProps,
            ...baseProps(props, { class: cssClass }),
            _
        } })
    ]);
});

Select.Option = Option;

export default Select;
