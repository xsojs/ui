import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Inner(props) {
    const { tag = 'div', _ } = props;
    this.view(() => [
        { [tag]: {
            ...baseProps(props, { class: 'carousel-inner' }),
            _
        } }
    ]);
}

export default com(Inner);
