import com from "@xso/com";

import baseProps from "../utils/baseProps";
import {isArray, isFunction} from "@xso/utils";

import Link from './Link';
import Heading from './Heading';

const Alert = com(function Alert(props) {
    const {
        theme = null,
        mode = null,
        dismissible = false,
        instant = false,
        _
    } = props;
    const variant = theme || mode;
    let cssClass = 'alert';
    if (variant) {
        cssClass += ` theme-${variant}`;
    }
    if (instant) {
        cssClass += ' alert-instant';
    }
    let __ = [];
    if (_) {
        if (isArray(_)) {
            __ = [..._];
        } else {
            __.push(_);
        }
    }
    if (dismissible) {
        __.push({ button: {
            type: 'button',
            class: 'btn-close ms-auto',
            'data-bs-dismiss': 'alert',
            'aria-label': 'Close',
            onClick: () => isFunction(props.onClose) && props.onClose()
        } });
    }
    this.view(()=> {
        return [
            { div: {
                ...baseProps(props, { class: cssClass }),
                role: 'alert',
                _: __
            } }
        ];
    });
});

Alert.Link = Link;
Alert.Heading = Heading;

export default Alert;
