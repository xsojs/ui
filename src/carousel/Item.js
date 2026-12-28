import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Item(props) {
    const {
        tag = 'div',
        active = false,
        interval = null,
        _
    } = props;
    let cssClass = 'carousel-item';
    if (active) {
        cssClass += ' active';
    }
    const extraProps = {};
    if (interval !== null && interval !== undefined) {
        extraProps['data-bs-interval'] = interval;
    }
    this.view(() => [
        { [tag]: {
            ...extraProps,
            ...baseProps(props, { class: cssClass }),
            _
        } }
    ]);
}

export default com(Item);
