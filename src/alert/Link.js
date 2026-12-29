import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Link(props) {
    const { href = '#', _ } = props;
    let cssClass = 'alert-link';
    const extraProps = {};
    const hasClickHandler = typeof props.onClick === 'function' || typeof props.onclick === 'function';
    if (!hasClickHandler && href === '#') {
        extraProps.onClick = (event) => event.preventDefault();
    }
    this.view(()=> [
        { a: {
            ...extraProps,
            ...baseProps(props, { class: cssClass }),
            href,
            _
        } }
    ]);
};

export default com(Link);
