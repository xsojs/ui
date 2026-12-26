import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Divider(props) {
    this.view(()=> [
        { hr: {
            ...baseProps(props, { class: 'menu-divider' })
        } }
    ]);
}

export default com(Divider);
