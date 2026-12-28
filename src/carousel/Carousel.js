import com from "@xso/com";
import { Carousel as BootstrapCarousel } from "bootstrap";

import baseProps from "../utils/baseProps";
import generateID from "../utils/generateID";

import Inner from "./Inner";
import Item from "./Item";
import Control from "./Control";
import Indicators from "./Indicators";
import Indicator from "./Indicator";
import OverlayControls from "./OverlayControls";
import PlayPause from "./PlayPause";

const Carousel = com(function Carousel(props) {
    const {
        tag = 'div',
        id = null,
        slide = null,
        fade = false,
        overlay = false,
        auto = false,
        center = false,
        dark = false,
        theme = null,
        ends = null,
        autoplay = false,
        interval = null,
        keyboard = null,
        pause = null,
        items = null,
        itemsGap = null,
        itemsPeek = null,
        gap = null,
        peek = null,
        ariaLabel = null,
        ariaLabelledBy = null,
        _
    } = props;
    const carouselId = id || 'carousel_' + generateID();
    let cssClass = 'carousel';
    if (fade) {
        cssClass += ' carousel-fade';
    }
    if (overlay) {
        cssClass += ' carousel-overlay';
    }
    if (auto) {
        cssClass += ' carousel-auto';
    }
    if (center) {
        cssClass += ' carousel-center';
    }
    const includeSlide = slide === null ? !fade : slide;
    if (includeSlide) {
        cssClass += ' slide';
    }
    const extraProps = {};
    if (theme) {
        extraProps['data-bs-theme'] = theme;
    } else if (dark) {
        extraProps['data-bs-theme'] = 'dark';
    }
    if (autoplay === true) {
        extraProps['data-bs-autoplay'] = 'true';
    }
    if (ends !== null && ends !== undefined) {
        extraProps['data-bs-ends'] = ends;
    }
    if (interval !== null && interval !== undefined) {
        extraProps['data-bs-interval'] = interval;
    }
    if (ariaLabel) {
        extraProps['aria-label'] = ariaLabel;
    }
    if (ariaLabelledBy) {
        extraProps['aria-labelledby'] = ariaLabelledBy;
    }
    const styleVars = {};
    if (items !== null && items !== undefined) {
        styleVars['--bs-carousel-items'] = items;
    }
    const gapValue = itemsGap !== null && itemsGap !== undefined ? itemsGap : gap;
    if (gapValue !== null && gapValue !== undefined) {
        styleVars['--bs-carousel-items-gap'] = typeof gapValue === 'number' ? `${gapValue}px` : gapValue;
    }
    const peekValue = itemsPeek !== null && itemsPeek !== undefined ? itemsPeek : peek;
    if (peekValue !== null && peekValue !== undefined) {
        styleVars['--bs-carousel-items-peek'] = typeof peekValue === 'number' ? `${peekValue}px` : peekValue;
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
    const renderProps = {
        ...props,
        id: carouselId,
    };
    if (mergedStyle !== undefined) {
        renderProps.style = mergedStyle;
    }
    const options = {};
    if (autoplay !== null && autoplay !== undefined) {
        options.autoplay = autoplay;
    }
    if (ends !== null && ends !== undefined) {
        options.ends = ends;
    }
    if (interval !== null && interval !== undefined) {
        options.interval = interval;
    }
    if (keyboard !== null && keyboard !== undefined) {
        options.keyboard = keyboard;
    }
    if (pause !== null && pause !== undefined) {
        options.pause = pause;
    }
    const optionsKey = JSON.stringify(options);
    const ref = this.ref();
    let carousel = null;
    let carouselElement = null;
    let carouselOptions = null;
    this.changes([ref], () => {
        const element = ref.current;
        if (!element) {
            return;
        }
        if (carousel && (carouselElement !== element || carouselOptions !== optionsKey)) {
            carousel.dispose();
            carousel = null;
        }
        if (!carousel) {
            const existing = BootstrapCarousel.getInstance(element);
            if (existing) {
                if (carouselOptions === optionsKey) {
                    carousel = existing;
                } else {
                    existing.dispose();
                    carousel = new BootstrapCarousel(element, options);
                }
            } else {
                carousel = new BootstrapCarousel(element, options);
            }
        }
        carouselElement = element;
        carouselOptions = optionsKey;
    });
    this.unmount(() => {
        if (carousel) {
            carousel.dispose();
            carousel = null;
        }
    });
    this.view(() => [
        ref.set({ [tag]: {
            ...extraProps,
            ...baseProps(renderProps, { class: cssClass }),
            _
        } })
    ]);
});

Carousel.Inner = Inner;
Carousel.Item = Item;
Carousel.Control = Control;
Carousel.Indicators = Indicators;
Carousel.Indicator = Indicator;
Carousel.OverlayControls = OverlayControls;
Carousel.PlayPause = PlayPause;

export default Carousel;
