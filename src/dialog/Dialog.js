import com from "@xso/com";
import {isObject, isString} from "@xso/utils";
import { Dialog as BootstrapDialog } from "bootstrap";

import baseProps from "../utils/baseProps";
import generateID from "../utils/generateID";

import Header from "./Header";
import Title from "./Title";
import Body from "./Body";
import Footer from "./Footer";

const sizes = {
    sm: 'sm',
    lg: 'lg',
    xl: 'xl',
    '2xl': '2xl',
    xxl: '2xl',
};

const breakpoints = ['sm', 'md', 'lg', 'xl', '2xl', 'xxl'];

function normalizeBreakpoint(value) {
    return value === 'xxl' ? '2xl' : value;
}

function fullscreenClasses(fullscreen) {
    if (!fullscreen) {
        return [];
    }
    if (fullscreen === true) {
        return ['dialog-fullscreen'];
    }
    if (isString(fullscreen)) {
        if (fullscreen === 'always') {
            return ['dialog-fullscreen'];
        }
        if (fullscreen === 'xs' || fullscreen === 'default') {
            return ['dialog-fullscreen'];
        }
        if (fullscreen.includes(':') || fullscreen.includes('dialog-fullscreen')) {
            return [fullscreen];
        }
        const down = fullscreen.replace(/^(sm|md|lg|xl|2xl|xxl)-down$/, (match, breakpoint) => {
            return `${normalizeBreakpoint(breakpoint)}-down`;
        });
        if (down.includes('-down')) {
            return [`${down}:dialog-fullscreen`];
        }
        const breakpoint = normalizeBreakpoint(fullscreen);
        if (breakpoints.includes(fullscreen)) {
            return [`${breakpoint}-down:dialog-fullscreen`];
        }
        return [fullscreen];
    }
    if (isObject(fullscreen)) {
        const classes = [];
        for (const key of Object.keys(fullscreen)) {
            if (!fullscreen[key]) {
                continue;
            }
            if (key === 'xs' || key === 'default') {
                classes.push('dialog-fullscreen');
                continue;
            }
            classes.push(`${normalizeBreakpoint(key)}-down:dialog-fullscreen`);
        }
        return classes;
    }
    return [];
}

const Dialog = com(function Dialog(props) {
    const {
        tag = 'dialog',
        id = null,
        size = null,
        fullscreen = false,
        scrollable = false,
        instant = false,
        slideDown = false,
        slideUp = false,
        dark = false,
        theme = null,
        modal = true,
        backdrop = true,
        keyboard = true,
        ariaLabel = null,
        ariaLabelledBy = null,
        closedby = null,
        _
    } = props;
    const dialogId = id || 'dialog_' + generateID();
    let cssClass = 'dialog';
    if (size && sizes[size]) {
        cssClass += ` dialog-${sizes[size]}`;
    }
    for (const fullscreenClass of fullscreenClasses(fullscreen)) {
        cssClass += ` ${fullscreenClass}`;
    }
    if (scrollable) {
        cssClass += ' dialog-scrollable';
    }
    if (instant) {
        cssClass += ' dialog-instant';
    }
    if (slideDown) {
        cssClass += ' dialog-slide-down';
    }
    if (slideUp) {
        cssClass += ' dialog-slide-up';
    }
    const extraProps = {};
    if (theme) {
        extraProps['data-bs-theme'] = theme;
    } else if (dark) {
        extraProps['data-bs-theme'] = 'dark';
    }
    if (ariaLabel) {
        extraProps['aria-label'] = ariaLabel;
    }
    if (ariaLabelledBy) {
        extraProps['aria-labelledby'] = ariaLabelledBy;
    }
    if (closedby) {
        extraProps.closedby = closedby;
    }
    const renderProps = {
        ...props,
        id: dialogId,
    };
    const options = {
        backdrop,
        keyboard,
        modal,
    };
    const optionsKey = JSON.stringify(options);
    const ref = this.ref();
    let dialog = null;
    let dialogElement = null;
    let dialogOptions = null;
    this.changes([ref], () => {
        const element = ref.current;
        if (!element) {
            return;
        }
        if (dialog && (dialogElement !== element || dialogOptions !== optionsKey)) {
            dialog.dispose();
            dialog = null;
        }
        if (!dialog) {
            const existing = BootstrapDialog.getInstance(element);
            if (existing) {
                if (dialogOptions === optionsKey) {
                    dialog = existing;
                } else {
                    existing.dispose();
                    dialog = new BootstrapDialog(element, options);
                }
            } else {
                dialog = new BootstrapDialog(element, options);
            }
        }
        dialogElement = element;
        dialogOptions = optionsKey;
    });
    this.unmount(() => {
        if (dialog) {
            dialog.dispose();
            dialog = null;
        }
    });
    this.view(()=> [
        ref.set({ [tag]: {
            ...extraProps,
            ...baseProps(renderProps, { class: cssClass }),
            _
        } })
    ]);
});

Dialog.Header = Header;
Dialog.Title = Title;
Dialog.Body = Body;
Dialog.Footer = Footer;

export default Dialog;
