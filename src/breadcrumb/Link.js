import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Link(props) {
    const { active = false, href = '#', _ } = props;
    let cssClass = 'breadcrumb-link';
    if (active) {
        cssClass += ' active';
    }
    const extraProps = {};
    const hasClickHandler = typeof props.onClick === 'function' || typeof props.onclick === 'function';
    if (!hasClickHandler && href === '#') {
        extraProps.onClick = (event) => event.preventDefault();
    }
    if (href) {
        extraProps.href = href;
    }
    this.view(()=> [
        { a: {
            ...extraProps,
            ...baseProps(props, { class: cssClass }),
            _
        } }
    ]);
};

export default com(Link);
