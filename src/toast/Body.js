import com from "@xso/com";

import baseProps from "../utils/baseProps";

const Body = com(function Body(props) {
    const {
        tag = 'div',
        _
    } = props;
    const tagName = tag || 'div';
    this.view(()=> [
        { [tagName]: {
            ...baseProps(props, { class: 'toast-body' }),
            _
        } }
    ]);
});

export default Body;
