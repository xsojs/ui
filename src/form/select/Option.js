import com from "@xso/com";

import baseProps from "../../utils/baseProps";

const Option = com(function Option(props) {
    const {
        value,
        selected = false,
        disabled = false,
        _
    } = props;
    const extraProps = {};
    if (value !== undefined && value !== null) {
        extraProps.value = value;
    }
    if (selected) {
        extraProps.selected = true;
    }
    if (disabled) {
        extraProps.disabled = true;
    }
    this.view(()=> [
        { option: {
            ...extraProps,
            ...baseProps(props, { }),
            _
        } }
    ]);
});

export default Option;
