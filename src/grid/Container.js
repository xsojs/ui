import com from "@xso/com";
import {isObject, isString} from "@xso/utils";

import baseProps from "../utils/baseProps";

function containerClass(key) {
    const breakpoint = key === 'xxl' ? '2xl' : key;
    if (breakpoint === 'xs' || breakpoint === 'default') {
        return 'container';
    }
    return `${breakpoint}:container`;
}

function Container(props) {
    const { fluid = false, span = null, textCenter = false, _ } = props;
    let cssClass = '';
    if (fluid) {
        cssClass = 'container-fluid';
    } else if (span) {
        if (isString(span)) {
            cssClass = containerClass(span);
        } else if (isObject(span)) {
            const classes = [];
            for (const key of Object.keys(span)) {
                if (span[key] === true) {
                    classes.push(containerClass(key));
                }
            }
            cssClass = classes.join(' ');
        }
    }
    if (cssClass === '') {
        cssClass = 'container';
    }
    if (textCenter === true) {
        cssClass += ' text-center';
    }
    this.view(()=> [
        { div: {
            ...baseProps(props, { class: cssClass.trim() }),
            _
        } }
    ]);
}

export default com(Container);
