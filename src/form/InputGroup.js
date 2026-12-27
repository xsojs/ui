import com from "@xso/com";

import baseProps from "../utils/baseProps";

const InputGroup = com(function InputGroup(props) {
    const {
        size = null,
        _
    } = props;
    let cssClass = 'input-group';
    if (size === 'sm' || size === 'small') {
        cssClass += ' input-group-sm';
    } else if (size === 'lg' || size === 'large') {
        cssClass += ' input-group-lg';
    }
    this.view(()=> [
        { div: {
            ...baseProps(props, { class: cssClass }),
            _
        } }
    ]);
});

const Text = com(function Text(props) {
    const { tag = 'span', _ } = props;
    const extraProps = {};
    if (props.for) {
        extraProps.for = props.for;
    }
    this.view(()=> [
        { [tag]: {
            ...extraProps,
            ...baseProps(props, { class: 'input-group-text' }),
            _
        } }
    ]);
});

InputGroup.Text = Text;

export default InputGroup;
