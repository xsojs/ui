import com from "@xso/com";

import Button from "../button/Button";
import { targetSelector } from "./utils";

function Control(props) {
    const {
        direction = 'prev',
        target = null,
        label = null,
        _: content = null,
        ...buttonProps
    } = props;
    const isPrev = direction === 'prev';
    const text = label || (isPrev ? 'Previous' : 'Next');
    const defaultContent = [
        { span: {
            class: isPrev ? 'carousel-icon-prev' : 'carousel-icon-next',
            'aria-hidden': 'true',
        } },
        { span: { class: 'visually-hidden', _: text } },
    ];
    this.view(() => [
        { [Button]: {
            icon: true,
            size: 'sm',
            ...buttonProps,
            target: targetSelector(target),
            slide: isPrev ? 'prev' : 'next',
            _: content !== null && content !== undefined ? content : defaultContent,
        } }
    ]);
}

export default com(Control);
