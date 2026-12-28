import com from "@xso/com";

import baseProps from "../utils/baseProps";

function OverflowMenu(props) {
    const {
        tag = 'div',
        _
    } = props;
    this.view(()=> [
        { [tag]: {
            ...baseProps(props, { class: 'nav-overflow-menu menu' }),
            _
        } }
    ]);
}

export default com(OverflowMenu);
