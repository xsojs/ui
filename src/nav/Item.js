import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Item(props) {
    const { _ } = props;
    let cssClass = 'nav-item';
    this.view(()=> [
        { li: {
            ...baseProps(props, { class: cssClass }),
            _
        } }
    ]);
}

export default com(Item);
