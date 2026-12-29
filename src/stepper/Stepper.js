import com from "@xso/com";
import {isObject, isString} from "@xso/utils";

import baseProps from "../utils/baseProps";

import Item from "./StepperItem";
import Link from "./StepperLink";
import Overflow from "./StepperOverflow";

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
        classes.push('stepper-horizontal');
        return classes;
    }
    if (isString(horizontal)) {
        if (horizontal === 'xs' || horizontal === 'default') {
            classes.push('stepper-horizontal');
        } else if (horizontal.includes('stepper-horizontal')) {
            classes.push(horizontal);
        } else if (breakpoints[horizontal]) {
            classes.push(`${breakpoints[horizontal]}:stepper-horizontal`);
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
                classes.push('stepper-horizontal');
            } else if (breakpoints[key]) {
                classes.push(`${breakpoints[key]}:stepper-horizontal`);
            } else {
                classes.push(`${key}:stepper-horizontal`);
            }
        }
    }
    return classes;
}

const Stepper = com(function Stepper(props) {
    const {
        tag = 'ol',
        horizontal = false,
        vertical = false,
        gap = null,
        _
    } = props;
    const tagName = tag || 'ol';
    let cssClass = 'stepper';
    for (const horizontalClass of horizontalClasses(horizontal)) {
        cssClass += ` ${horizontalClass}`;
    }
    if (vertical) {
        cssClass += ' stepper-vertical';
    }
    const styleVars = {};
    if (gap !== null && gap !== undefined) {
        styleVars['--bs-stepper-gap'] = typeof gap === 'number' ? `${gap}px` : gap;
    }
    let mergedStyle = props.style;
    if (Object.keys(styleVars).length > 0) {
        if (typeof mergedStyle === 'string') {
            mergedStyle = mergedStyle + '; ' + Object.entries(styleVars)
                .map(([key, value]) => `${key}: ${value};`)
                .join(' ');
        } else {
            mergedStyle = {
                ...(mergedStyle || {}),
                ...styleVars,
            };
        }
    }
    const renderProps = { ...props };
    if (mergedStyle !== undefined) {
        renderProps.style = mergedStyle;
    }
    this.view(()=> [
        { [tagName]: {
            ...baseProps(renderProps, { class: cssClass }),
            _
        } }
    ]);
});

Stepper.Item = Item;
Stepper.Link = Link;
Stepper.Overflow = Overflow;

export default Stepper;
