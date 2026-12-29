import com from "@xso/com";
import { Tooltip as BootstrapTooltip } from "bootstrap";

import baseProps from "../utils/baseProps";

const Tooltip = com(function Tooltip(props) {
    const {
        tag = 'span',
        title = null,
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
    let tooltip = null;
    let tooltipElement = null;
    let tooltipOptions = null;
    this.changes([ref], () => {
        const element = ref.current;
        if (!element) {
            return;
        }
        if (tooltip && (tooltipElement !== element || tooltipOptions !== optionsKey)) {
            tooltip.dispose();
            tooltip = null;
        }
        if (!tooltip) {
            const existing = BootstrapTooltip.getInstance(element);
            if (existing) {
                if (tooltipOptions === optionsKey) {
                    tooltip = existing;
                } else {
                    existing.dispose();
                    tooltip = new BootstrapTooltip(element, options);
                }
            } else {
                tooltip = new BootstrapTooltip(element, options);
            }
        }
        tooltipElement = element;
        tooltipOptions = optionsKey;
    });
    this.unmount(() => {
        if (tooltip) {
            tooltip.dispose();
            tooltip = null;
        }
    });
    const extraProps = {
        'data-bs-toggle': 'tooltip',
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

export default Tooltip;
