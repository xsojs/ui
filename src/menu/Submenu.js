import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Submenu(props) {
    const { show = false, _ } = props;
    let cssClass = 'submenu';
    if (show) {
        cssClass += ' show';
    }
    this.view(()=> [
        { div: {
            ...baseProps(props, { class: cssClass }),
            _
        } }
    ]);
}

export default com(Submenu);
