import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Text(props) {
    const { tag = 'span', _ } = props;
    this.view(()=> [
        { [tag]: {
            ...baseProps(props, { class: 'menu-text' }),
            _
        } }
    ]);
}

export default com(Text);
