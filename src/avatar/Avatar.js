import com from "@xso/com";
import {isArray} from "@xso/utils";

import baseProps from "../utils/baseProps";

import Image from "./Image";
import Status from "./Status";
import Stack from "./Stack";

const Avatar = com(function Avatar(props) {
    const {
        tag = 'span',
        src = null,
        alt = '',
        size = null,
        theme = null,
        subtle = false,
        status = null,
        statusLabel = null,
        _
    } = props;
    let cssClass = 'avatar';
    if (size === 'xs' || size === 'sm' || size === 'lg' || size === 'xl') {
        cssClass += ` avatar-${size}`;
    }
    if (theme) {
        cssClass += ` theme-${theme}`;
    }
    if (subtle) {
        cssClass += ' avatar-subtle';
    }
    const children = [];
    if (src !== null && src !== undefined) {
        children.push({ [Image]: { src, alt } });
    }
    if (isArray(_)) {
        children.push(..._);
    } else if (_ !== undefined && _ !== null) {
        children.push(_);
    }
    if (status) {
        children.push({ [Status]: {
            status,
            ariaLabel: statusLabel || undefined,
        } });
    }
    this.view(()=> [
        { [tag]: {
            ...baseProps(props, { class: cssClass }),
            _: children
        } }
    ]);
});

Avatar.Image = Image;
Avatar.Status = Status;
Avatar.Stack = Stack;

export default Avatar;
