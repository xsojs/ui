import com from "@xso/com";

import baseProps from "../utils/baseProps";

function OverflowIcon(props) {
    const {
        tag = 'span',
        _
    } = props;
    this.view(()=> [
        { [tag]: {
            ...baseProps(props, { class: 'nav-overflow-icon' }),
            _
        } }
    ]);
}

export default com(OverflowIcon);
