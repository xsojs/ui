import com from "@xso/com";

import baseProps from "../utils/baseProps";

const Header = com(function Header(props) {
    const {
        tag = 'div',
        _
    } = props;
    const tagName = tag || 'div';
    this.view(()=> [
        { [tagName]: {
            ...baseProps(props, { class: 'toast-header' }),
            _
        } }
    ]);
});

export default Header;
