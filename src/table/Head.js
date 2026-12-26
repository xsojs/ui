import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Head(props) {
    const { light = false, dark = false, _ } = props;
    const extraProps = {};
    if (dark) {
        extraProps['data-bs-theme'] = 'dark';
    } else if (light) {
        extraProps['data-bs-theme'] = 'light';
    }
    this.view(()=> [
        { thead: {
            ...extraProps,
            ...baseProps(props),
            _
        } }
    ]);
};

export default com(Head);
