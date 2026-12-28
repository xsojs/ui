import com from "@xso/com";
import {isString} from "@xso/utils";
import { Drawer as BootstrapDrawer } from "bootstrap";

import baseProps from "../utils/baseProps";
import generateID from "../utils/generateID";

import Header from "./Header";
import Title from "./Title";
import Body from "./Body";
import Footer from "./Footer";

const placements = {
    start: 'start',
    end: 'end',
    top: 'top',
    bottom: 'bottom',
    left: 'start',
    right: 'end',
};

const breakpoints = {
    sm: 'sm',
    md: 'md',
    lg: 'lg',
    xl: 'xl',
    '2xl': '2xl',
    xxl: '2xl',
};

function responsiveClass(responsive) {
    if (!responsive) {
        return null;
    }
    if (responsive === true) {
        return 'lg:drawer';
    }
    if (isString(responsive)) {
        if (responsive === 'xs' || responsive === 'default') {
            return 'drawer';
        }
        if (responsive.includes(':drawer')) {
            return responsive;
        }
        const breakpoint = breakpoints[responsive];
        if (breakpoint) {
            return `${breakpoint}:drawer`;
        }
    }
    return null;
}

const Drawer = com(function Drawer(props) {
    const {
        tag = 'dialog',
        id = null,
        placement = 'start',
        fullscreen = false,
        responsive = null,
        sheet = false,
        translucent = false,
        fitContent = false,
        instant = false,
        dark = false,
        theme = null,
        open = false,
        scroll = false,
        backdrop = true,
        keyboard = true,
        ariaLabel = null,
        ariaLabelledBy = null,
        closedby = null,
        _
    } = props;
    const drawerId = id || 'drawer_' + generateID();
    let cssClass = responsiveClass(responsive) || 'drawer';
    const placementName = placements[placement] || 'start';
    const isFullscreen = fullscreen || placement === 'fullscreen';
    cssClass += ` drawer-${placementName}`;
    if (isFullscreen) {
        cssClass += ' drawer-fullscreen';
    }
    if (sheet) {
        cssClass += ' drawer-sheet';
    }
    if (translucent) {
        cssClass += ' drawer-translucent';
    }
    if (fitContent) {
        cssClass += ' drawer-fit-content';
    }
    if (instant) {
        cssClass += ' drawer-instant';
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
    if (open) {
        extraProps.open = true;
    }
    const renderProps = {
        ...props,
        id: drawerId,
    };
    const options = {
        backdrop,
        keyboard,
        scroll,
    };
    const optionsKey = JSON.stringify(options);
    const ref = this.ref();
    let drawer = null;
    let drawerElement = null;
    let drawerOptions = null;
    this.changes([ref], () => {
        const element = ref.current;
        if (!element) {
            return;
        }
        if (drawer && (drawerElement !== element || drawerOptions !== optionsKey)) {
            drawer.dispose();
            drawer = null;
        }
        if (!drawer) {
            const existing = BootstrapDrawer.getInstance(element);
            if (existing) {
                if (drawerOptions === optionsKey) {
                    drawer = existing;
                } else {
                    existing.dispose();
                    drawer = new BootstrapDrawer(element, options);
                }
            } else {
                drawer = new BootstrapDrawer(element, options);
            }
        }
        drawerElement = element;
        drawerOptions = optionsKey;
    });
    this.unmount(() => {
        if (drawer) {
            drawer.dispose();
            drawer = null;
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

Drawer.Header = Header;
Drawer.Title = Title;
Drawer.Body = Body;
Drawer.Footer = Footer;

export default Drawer;
