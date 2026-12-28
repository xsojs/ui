import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Header(props) {
    const {
        tag = 'div',
        _
    } = props;
    this.view(()=> [
        { [tag]: {
            ...baseProps(props, { class: 'drawer-header' }),
            _
        } }
    ]);
}

export default com(Header);
