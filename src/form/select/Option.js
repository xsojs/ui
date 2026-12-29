import com from "@xso/com";
import {isArray} from "@xso/utils";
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
    if (selected || (this.parent.props().value && (
        (isArray(this.parent.props().value) && this.parent.props().value.find((v) => v == value))
        || this.parent.props().value == value))) {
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
