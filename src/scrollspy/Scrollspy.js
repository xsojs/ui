import com from "@xso/com";
import { ScrollSpy as BootstrapScrollSpy } from "bootstrap";

import baseProps from "../utils/baseProps";

const Scrollspy = com(function Scrollspy(props) {
    const {
        tag = 'div',
        target = null,
        rootMargin = null,
        smoothScroll = false,
        threshold = null,
        topMargin = null,
        tabindex = 0,
        ariaLabel = null,
        _
    } = props;
    const tagName = tag || 'div';
    const options = {};
    if (target !== null && target !== undefined) {
        options.target = target;
    }
    if (rootMargin !== null && rootMargin !== undefined) {
        options.rootMargin = rootMargin;
    }
    if (smoothScroll !== null && smoothScroll !== undefined) {
        options.smoothScroll = smoothScroll;
    }
    if (threshold !== null && threshold !== undefined) {
        options.threshold = threshold;
    }
    if (topMargin !== null && topMargin !== undefined) {
        options.topMargin = topMargin;
    }
    const optionsKey = JSON.stringify(options, (key, value) => {
        if (typeof value === 'function') {
            return value.toString();
        }
        if (typeof Element !== 'undefined' && value instanceof Element) {
            return value.id ? `#${value.id}` : value.tagName;
        }
        return value;
    });
    const ref = this.ref();
    let scrollspy = null;
    let scrollspyElement = null;
    let scrollspyOptions = null;
    this.changes([ref], () => {
        const element = ref.current;
        if (!element) {
            return;
        }
        if (scrollspy && (scrollspyElement !== element || scrollspyOptions !== optionsKey)) {
            scrollspy.dispose();
            scrollspy = null;
        }
        if (!scrollspy) {
            const existing = BootstrapScrollSpy.getInstance(element);
            if (existing) {
                if (scrollspyOptions === optionsKey) {
                    scrollspy = existing;
                } else {
                    existing.dispose();
                    scrollspy = new BootstrapScrollSpy(element, options);
                }
            } else {
                scrollspy = new BootstrapScrollSpy(element, options);
            }
        } else {
            scrollspy.refresh();
        }
        scrollspyElement = element;
        scrollspyOptions = optionsKey;
    });
    this.unmount(() => {
        if (scrollspy) {
            scrollspy.dispose();
            scrollspy = null;
        }
    });
    const extraProps = {
        'data-bs-spy': 'scroll',
    };
    if (target && typeof target === 'string') {
        extraProps['data-bs-target'] = target;
    }
    if (rootMargin !== null && rootMargin !== undefined) {
        extraProps['data-bs-root-margin'] = rootMargin;
    }
    if (smoothScroll) {
        extraProps['data-bs-smooth-scroll'] = 'true';
    }
    if (threshold !== null && threshold !== undefined) {
        extraProps['data-bs-threshold'] = Array.isArray(threshold) ? threshold.join(',') : String(threshold);
    }
    if (topMargin !== null && topMargin !== undefined) {
        extraProps['data-bs-top-margin'] = topMargin;
    }
    if (tabindex !== null && tabindex !== undefined) {
        extraProps.tabindex = tabindex;
    }
    if (ariaLabel) {
        extraProps['aria-label'] = ariaLabel;
    }
    this.view(()=> [
        ref.set({ [tagName]: {
            ...extraProps,
            ...baseProps(props, { class: 'scrollspy' }),
            _
        } })
    ]);
});

export default Scrollspy;
