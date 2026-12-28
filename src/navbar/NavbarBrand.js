import com from "@xso/com";

import baseProps from "../utils/baseProps";

function NavbarBrand(props) {
    const {
        tag = 'a',
        href = null,
        _
    } = props;
    const tagName = tag || 'a';
    const extraProps = {};
    if (tagName === 'a' && href !== null && href !== undefined) {
        extraProps.href = href;
    }
    this.view(()=> [
        { [tagName]: {
            ...extraProps,
            ...baseProps(props, { class: 'navbar-brand' }),
            _
        } }
    ]);
}

export default com(NavbarBrand);
