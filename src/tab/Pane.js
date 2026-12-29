import com from "@xso/com";

import baseProps from "../utils/baseProps";

const Pane = com(function Pane(props) {
    const {
        tag = 'div',
        id = null,
        active = false,
        instant = false,
        hash = false,
        role = 'tabpanel',
        ariaLabelledBy = null,
        ariaLabel = null,
        tabindex = 0,
        _
    } = props;
    const tagName = tag || 'div';
    let cssClass = 'tab-pane';
    if (active) {
        cssClass += ' active show';
    }
    if (instant) {
        cssClass += ' tab-pane-instant';
    }
    const extraProps = {};
    if (id) {
        extraProps.id = id;
    }
    if (role) {
        extraProps.role = role;
    }
    if (ariaLabelledBy) {
        extraProps['aria-labelledby'] = ariaLabelledBy;
    }
    if (ariaLabel) {
        extraProps['aria-label'] = ariaLabel;
    }
    if (tabindex !== null && tabindex !== undefined) {
        extraProps.tabindex = tabindex;
    }
    if (hash) {
        extraProps['data-bs-hash'] = true;
    }
    this.view(()=> [
        { [tagName]: {
            ...extraProps,
            ...baseProps(props, { class: cssClass }),
            _
        } }
    ]);
});

export default Pane;
