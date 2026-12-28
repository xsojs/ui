import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Title(props) {
    const {
        tag = 'h2',
        tabindex = null,
        autofocus = false,
        _
    } = props;
    const extraProps = {};
    if (tabindex !== null && tabindex !== undefined) {
        extraProps.tabindex = tabindex;
    }
    if (autofocus) {
        extraProps.autofocus = true;
    }
    this.view(()=> [
        { [tag]: {
            ...extraProps,
            ...baseProps(props, { class: 'drawer-title' }),
            _
        } }
    ]);
}

export default com(Title);
