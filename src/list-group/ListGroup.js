import com from "@xso/com";
import {isObject, isString} from "@xso/utils";

import baseProps from "../utils/baseProps";

import Item from "./Item";
import Link from "./Link";
import Button from "./Button";

const breakpoints = {
    sm: 'sm',
    md: 'md',
    lg: 'lg',
    xl: 'xl',
    '2xl': '2xl',
    xxl: '2xl',
};

function horizontalClasses(horizontal) {
    const classes = [];
    if (!horizontal) {
        return classes;
    }
    if (horizontal === true) {
        classes.push('list-group-horizontal');
        return classes;
    }
    if (isString(horizontal)) {
        if (horizontal === 'xs' || horizontal === 'default') {
            classes.push('list-group-horizontal');
        } else if (horizontal.includes('list-group-horizontal')) {
            classes.push(horizontal);
        } else if (breakpoints[horizontal]) {
            classes.push(`${breakpoints[horizontal]}:list-group-horizontal`);
        } else {
            classes.push(horizontal);
        }
        return classes;
    }
    if (isObject(horizontal)) {
        for (const key of Object.keys(horizontal)) {
            if (!horizontal[key]) {
                continue;
            }
            if (key === 'xs' || key === 'default') {
                classes.push('list-group-horizontal');
            } else if (breakpoints[key]) {
                classes.push(`${breakpoints[key]}:list-group-horizontal`);
            } else {
                classes.push(`${key}:list-group-horizontal`);
            }
        }
    }
    return classes;
}

const ListGroup = com(function ListGroup(props) {
    const {
        tag = null,
        flush = false,
        numbered = false,
        horizontal = false,
        role = null,
        ariaLabel = null,
        theme = null,
        mode = null,
        _
    } = props;
    const tagName = tag || (numbered ? 'ol' : 'ul');
    let cssClass = 'list-group';
    if (flush) {
        cssClass += ' list-group-flush';
    }
    if (numbered) {
        cssClass += ' list-group-numbered';
    }
    for (const horizontalClass of horizontalClasses(horizontal)) {
        cssClass += ` ${horizontalClass}`;
    }
    const variant = theme || mode;
    if (variant) {
        cssClass += ` theme-${variant}`;
    }
    const extraProps = {};
    if (role) {
        extraProps.role = role;
    }
    if (ariaLabel) {
        extraProps['aria-label'] = ariaLabel;
    }
    this.view(()=> [
        { [tagName]: {
            ...extraProps,
            ...baseProps(props, { class: cssClass }),
            _
        } }
    ]);
});

ListGroup.Item = Item;
ListGroup.Link = Link;
ListGroup.Button = Button;

export default ListGroup;
