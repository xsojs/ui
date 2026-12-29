import com from "@xso/com";
import { Toast as BootstrapToast } from "bootstrap";

import baseProps from "../utils/baseProps";
import generateID from "../utils/generateID";

import Header from "./Header";
import Body from "./Body";
import Container from "./Container";

const Toast = com(function Toast(props) {
    const {
        tag = 'div',
        id = null,
        autohide = true,
        delay = 5000,
        show = false,
        instant = false,
        translucent = false,
        dark = false,
        theme = null,
        mode = null,
        role = 'alert',
        ariaLive = 'assertive',
        ariaAtomic = true,
        _
    } = props;
    const tagName = tag || 'div';
    const toastId = id || 'toast_' + generateID();
    let cssClass = 'toast';
    if (instant) {
        cssClass += ' toast-instant';
    }
    if (translucent) {
        cssClass += ' toast-translucent';
    }
    const variant = theme || mode;
    if (variant) {
        cssClass += ` theme-${variant}`;
    }
    const extraProps = {};
    if (dark) {
        extraProps['data-bs-theme'] = 'dark';
    }
    if (role) {
        extraProps.role = role;
    }
    if (ariaLive) {
        extraProps['aria-live'] = ariaLive;
    }
    if (ariaAtomic !== null && ariaAtomic !== undefined) {
        extraProps['aria-atomic'] = ariaAtomic === true ? 'true' : ariaAtomic === false ? 'false' : String(ariaAtomic);
    }
    if (autohide === false) {
        extraProps['data-bs-autohide'] = 'false';
    }
    if (delay !== null && delay !== undefined) {
        extraProps['data-bs-delay'] = delay;
    }
    const options = {};
    if (autohide !== null && autohide !== undefined) {
        options.autohide = autohide;
    }
    if (delay !== null && delay !== undefined) {
        options.delay = delay;
    }
    const optionsKey = JSON.stringify(options);
    const renderProps = {
        ...props,
        id: toastId,
    };
    const ref = this.ref();
    let toast = null;
    let toastElement = null;
    let toastOptions = null;
    let desiredShow = false;
    let eventElement = null;
    let eventListeners = [];
    const clearEventListeners = () => {
        if (eventElement) {
            for (const [eventName, handler] of eventListeners) {
                eventElement.removeEventListener(eventName, handler);
            }
        }
        eventListeners = [];
        eventElement = null;
    };
    const bindEventListeners = (element) => {
        if (eventElement === element) {
            return;
        }
        clearEventListeners();
        if (!element) {
            return;
        }
        eventElement = element;
        const events = [
            ['show.bs.toast', props.onShow],
            ['shown.bs.toast', props.onShown],
            ['hide.bs.toast', props.onHide],
            ['hidden.bs.toast', props.onHidden],
        ];
        for (const [eventName, callback] of events) {
            if (typeof callback === 'function') {
                const handler = (event) => callback(event);
                element.addEventListener(eventName, handler);
                eventListeners.push([eventName, handler]);
            }
        }
    };
    const syncShow = () => {
        if (!toast) {
            return;
        }
        const shouldShow = Boolean(props.show);
        if (shouldShow === desiredShow) {
            return;
        }
        desiredShow = shouldShow;
        if (shouldShow) {
            if (!toast.isShown()) {
                toast.show();
            }
        } else if (toast.isShown()) {
            toast.hide();
        }
    };
    this.changes([ref], () => {
        const element = ref.current;
        if (!element) {
            return;
        }
        let recreated = false;
        if (toast && (toastElement !== element || toastOptions !== optionsKey)) {
            toast.dispose();
            toast = null;
            recreated = true;
        }
        if (!toast) {
            const existing = BootstrapToast.getInstance(element);
            if (existing) {
                if (toastOptions === optionsKey) {
                    toast = existing;
                } else {
                    existing.dispose();
                    toast = new BootstrapToast(element, options);
                    recreated = true;
                }
            } else {
                toast = new BootstrapToast(element, options);
                recreated = true;
            }
        }
        toastElement = element;
        toastOptions = optionsKey;
        bindEventListeners(element);
        if (recreated) {
            desiredShow = false;
        }
        syncShow();
    });
    this.unmount(() => {
        clearEventListeners();
        if (toast) {
            toast.dispose();
            toast = null;
        }
    });
    this.view(()=> [
        ref.set({ [tagName]: {
            ...extraProps,
            ...baseProps(renderProps, { class: cssClass }),
            _
        } })
    ]);
});

Toast.Header = Header;
Toast.Body = Body;
Toast.Container = Container;

export default Toast;
