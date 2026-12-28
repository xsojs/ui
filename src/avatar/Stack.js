import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Stack(props) {
    const {
        size = null,
        tag = 'div',
        _
    } = props;
    let cssClass = 'avatar-stack';
    if (size === 'xs' || size === 'sm' || size === 'lg' || size === 'xl') {
        cssClass += ` avatar-stack-${size}`;
    }
    this.view(()=> [
        { [tag]: {
            ...baseProps(props, { class: cssClass }),
            _
        } }
    ]);
}

export default com(Stack);
