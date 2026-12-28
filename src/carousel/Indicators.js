import com from "@xso/com";

import baseProps from "../utils/baseProps";
import Indicator from "./Indicator";
import { targetSelector } from "./utils";

function Indicators(props) {
    const {
        tag = 'div',
        count = 0,
        target = null,
        active = 0,
        _
    } = props;
    let content = _;
    if (content === undefined || content === null || (Array.isArray(content) && content.length === 0)) {
        const selector = targetSelector(target);
        content = Array.from({ length: count }, (_, index) => ({
            [Indicator]: {
                target: selector,
                index,
                active: index === active,
                label: `Slide ${index + 1}`,
            },
        }));
    }
    this.view(() => [
        { [tag]: {
            ...baseProps(props, { class: 'carousel-indicators' }),
            _: content
        } }
    ]);
}

export default com(Indicators);
