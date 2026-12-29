import com from "@xso/com";
import { Popover as BootstrapPopover } from "bootstrap";

import baseProps from "../utils/baseProps";

const Popover = com(function Popover(props) {
    const {
        tag = 'span',
        title = null,
        content = null,
        placement = null,
        trigger = null,
        container = null,
        html = null,
        animation = null,
        customClass = null,
        delay = null,
        offset = null,
        fallbackPlacements = null,
        boundary = null,
        selector = null,
        template = null,
        sanitize = null,
        sanitizeFn = null,
        allowList = null,
        floatingConfig = null,
        tabindex = null,
        ariaLabel = null,
        _
    } = props;
    const tagName = tag || 'span';
    const options = {};
    const setOption = (key, value) => {
        if (value !== null && value !== undefined) {
            options[key] = value;
        }
    };
    setOption('title', title);
    setOption('content', content);
    setOption('placement', placement);
    setOption('trigger', trigger);
    setOption('container', container);
    setOption('html', html);
    setOption('animation', animation);
    setOption('customClass', customClass);
    setOption('delay', delay);
    setOption('offset', offset);
    setOption('fallbackPlacements', fallbackPlacements);
    setOption('boundary', boundary);
    setOption('selector', selector);
    setOption('template', template);
    setOption('sanitize', sanitize);
    setOption('sanitizeFn', sanitizeFn);
    setOption('allowList', allowList);
    setOption('floatingConfig', floatingConfig);
    const optionsKey = JSON.stringify(options, (key, value) => (
        typeof value === 'function' ? value.toString() : value
    ));
    const ref = this.ref();
    let popover = null;
    let popoverElement = null;
    let popoverOptions = null;
    this.changes([ref], () => {
        const element = ref.current;
        if (!element) {
            return;
        }
        if (popover && (popoverElement !== element || popoverOptions !== optionsKey)) {
            popover.dispose();
            popover = null;
        }
        if (!popover) {
            const existing = BootstrapPopover.getInstance(element);
            if (existing) {
                if (popoverOptions === optionsKey) {
                    popover = existing;
                } else {
                    existing.dispose();
                    popover = new BootstrapPopover(element, options);
                }
            } else {
                popover = new BootstrapPopover(element, options);
            }
        }
        popoverElement = element;
        popoverOptions = optionsKey;
    });
    this.unmount(() => {
        if (popover) {
            popover.dispose();
            popover = null;
        }
    });
    const extraProps = {
        'data-bs-toggle': 'popover',
    };
    if (tabindex !== null && tabindex !== undefined) {
        extraProps.tabindex = tabindex;
    }
    if (ariaLabel) {
        extraProps['aria-label'] = ariaLabel;
    }
    this.view(()=> [
        ref.set({ [tagName]: {
            ...extraProps,
            ...baseProps(props, { class: 'd-inline-block' }),
            _
        } })
    ]);
});

export default Popover;
