import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Item(props) {
    const {
        tag = 'li',
        keep = false,
        overflow = false,
        _
    } = props;
    const tagName = tag || 'li';
    let cssClass = 'nav-item';
    if (keep) {
        cssClass += ' nav-overflow-keep';
    }
    if (overflow) {
        cssClass += ' nav-overflow-item';
    }
    this.view(()=> [
        { [tagName]: {
            ...baseProps(props, { class: cssClass }),
            _
        } }
    ]);
}

export default com(Item);
