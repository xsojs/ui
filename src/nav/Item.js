import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Item(props) {
    const {
        tag = 'li',
        _
    } = props;
    const tagName = tag || 'li';
    let cssClass = 'nav-item';
    this.view(()=> [
        { [tagName]: {
            ...baseProps(props, { class: cssClass }),
            _
        } }
    ]);
}

export default com(Item);
