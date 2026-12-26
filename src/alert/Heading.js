import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Heading(props) {
    const { tag = 'h4', _ } = props;
    let cssClass = 'alert-heading';
    this.view(()=> [
        { [tag]: {
            ...baseProps(props, { class: cssClass }),
            _
        } }
    ]);
};

export default com(Heading);
