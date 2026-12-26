import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Header(props) {
    const { tag = 'h6', _ } = props;
    this.view(()=> [
        { [tag]: {
            ...baseProps(props, { class: 'menu-header' }),
            _
        } }
    ]);
}

export default com(Header);
