import com from "@xso/com";

import baseProps from "../utils/baseProps";

function NavbarTogglerIcon(props) {
    const {
        tag = 'span',
        _
    } = props;
    const tagName = tag || 'span';
    this.view(()=> [
        { [tagName]: {
            'aria-hidden': 'true',
            ...baseProps(props, { class: 'navbar-toggler-icon' }),
            _
        } }
    ]);
}

export default com(NavbarTogglerIcon);
