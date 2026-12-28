import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Body(props) {
    const {
        tag = 'div',
        _
    } = props;
    this.view(()=> [
        { [tag]: {
            ...baseProps(props, { class: 'drawer-body' }),
            _
        } }
    ]);
}

export default com(Body);
