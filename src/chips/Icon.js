import com from "@xso/com";

import baseProps from "../utils/baseProps";
import IconBase from "../icon/Icon";

function Icon(props) {
    const {
        iconKey = null,
        _
    } = props;
    let content = _;
    if ((content === undefined || content === null) && iconKey) {
        content = { [IconBase]: { key: iconKey } };
    }
    this.view(()=> [
        { span: {
            ...baseProps(props, { class: 'chip-icon' }),
            _: content
        } }
    ]);
}

export default com(Icon);
