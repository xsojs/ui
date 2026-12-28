import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Group(props) {
    const { tag = 'div', _ } = props;
    this.view(()=> [
        { [tag]: {
            ...baseProps(props, { class: 'card-group' }),
            _
        } }
    ]);
}

export default com(Group);
