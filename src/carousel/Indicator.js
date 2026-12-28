import com from "@xso/com";

import baseProps from "../utils/baseProps";
import { targetSelector } from "./utils";

function Indicator(props) {
    const {
        target = null,
        index = 0,
        label = null,
        active = false,
        _
    } = props;
    const extraProps = {
        type: 'button',
        'data-bs-target': targetSelector(target),
        'data-bs-slide-to': String(index),
        'aria-label': label || `Slide ${index + 1}`,
    };
    if (active) {
        extraProps['aria-current'] = 'true';
    }
    this.view(() => [
        { button: {
            ...extraProps,
            ...baseProps(props, { class: active ? 'active' : '' }),
            _
        } }
    ]);
}

export default com(Indicator);
