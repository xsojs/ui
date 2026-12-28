import com from "@xso/com";

import baseProps from "../utils/baseProps";

function NavbarText(props) {
    const {
        tag = 'span',
        _
    } = props;
    const tagName = tag || 'span';
    this.view(()=> [
        { [tagName]: {
            ...baseProps(props, { class: 'navbar-text' }),
            _
        } }
    ]);
}

export default com(NavbarText);
