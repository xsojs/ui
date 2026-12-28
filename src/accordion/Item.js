import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Item(props) {
    const {
        name = null,
        open = false,
        _
    } = props;
    const extraProps = {};
    if (name) {
        extraProps.name = name;
    }
    if (open) {
        extraProps.open = true;
    }
    this.view(()=> [
        { details: {
            ...extraProps,
            ...baseProps(props, { class: 'accordion-item' }),
            _
        } }
    ]);
}

export default com(Item);
