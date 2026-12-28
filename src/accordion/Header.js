import com from "@xso/com";
import {isObject} from "@xso/utils";

import baseProps from "../utils/baseProps";

import Icon from "./Icon";

function Header(props) {
    const {
        icon = true,
        _
    } = props;
    let content = _;
    if (icon !== false && icon !== null) {
        const iconNode = (isObject(icon) && icon !== true)
            ? icon
            : { [Icon]: {} };
        if (content === undefined || content === null) {
            content = iconNode;
        } else if (Array.isArray(content)) {
            content = [...content, iconNode];
        } else {
            content = [content, iconNode];
        }
    }
    this.view(()=> [
        { summary: {
            ...baseProps(props, { class: 'accordion-header' }),
            _: content
        } }
    ]);
}

export default com(Header);
