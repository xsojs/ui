import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Footer(props) {
    const {
        tag = 'div',
        _
    } = props;
    this.view(()=> [
        { [tag]: {
            ...baseProps(props, { class: 'drawer-footer' }),
            _
        } }
    ]);
}

export default com(Footer);
