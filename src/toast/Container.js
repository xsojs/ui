import com from "@xso/com";

import baseProps from "../utils/baseProps";

const Container = com(function Container(props) {
    const {
        tag = 'div',
        _
    } = props;
    const tagName = tag || 'div';
    this.view(()=> [
        { [tagName]: {
            ...baseProps(props, { class: 'toast-container' }),
            _
        } }
    ]);
});

export default Container;
