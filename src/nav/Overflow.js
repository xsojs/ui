import com from "@xso/com";
import { NavOverflow as BootstrapNavOverflow } from "bootstrap";

import baseProps from "../utils/baseProps";

import Icon from "./OverflowIcon";
import Menu from "./OverflowMenu";

const Overflow = com(function Overflow(props) {
    const {
        tag = 'div',
        collapseBelow = 0,
        iconPlacement = 'start',
        menuPlacement = 'bottom-end',
        menuStrategy = 'absolute',
        moreText = 'More',
        moreIcon = null,
        threshold = 0,
        _
    } = props;
    const tagName = tag || 'div';
    const options = {
        collapseBelow,
        iconPlacement,
        menuPlacement,
        menuStrategy,
        moreText,
        threshold,
    };
    if (moreIcon !== null && moreIcon !== undefined) {
        options.moreIcon = moreIcon;
    }
    const optionsKey = JSON.stringify(options);
    const ref = this.ref();
    let navOverflow = null;
    let navOverflowElement = null;
    let navOverflowOptions = null;
    this.changes([ref], () => {
        const element = ref.current;
        if (!element) {
            return;
        }
        if (navOverflow && (navOverflowElement !== element || navOverflowOptions !== optionsKey)) {
            navOverflow.dispose();
            navOverflow = null;
        }
        if (!navOverflow) {
            const existing = BootstrapNavOverflow.getInstance(element);
            if (existing) {
                if (navOverflowOptions === optionsKey) {
                    navOverflow = existing;
                } else {
                    existing.dispose();
                    navOverflow = new BootstrapNavOverflow(element, options);
                }
            } else {
                navOverflow = new BootstrapNavOverflow(element, options);
            }
        }
        navOverflowElement = element;
        navOverflowOptions = optionsKey;
    });
    this.unmount(() => {
        if (navOverflow) {
            navOverflow.dispose();
            navOverflow = null;
        }
    });
    this.view(()=> [
        ref.set({ [tagName]: {
            'data-bs-toggle': 'nav-overflow',
            ...baseProps(props, { class: 'nav-overflow' }),
            _
        } })
    ]);
});

Overflow.Icon = Icon;
Overflow.Menu = Menu;

export default Overflow;
