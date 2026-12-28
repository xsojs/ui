import com from "@xso/com";

import Button from "../button/Button";
import { targetSelector } from "./utils";

function PlayPause(props) {
    const {
        target = null,
        pauseLabel = 'Pause',
        playLabel = 'Play',
        ...buttonProps
    } = props;
    const className = ((buttonProps.class ? buttonProps.class + ' ' : '') + 'carousel-control-play-pause').trim();
    this.view(() => [
        { [Button]: {
            icon: true,
            size: 'sm',
            ...buttonProps,
            class: className,
            target: targetSelector(target),
            ariaLabel: buttonProps.ariaLabel || pauseLabel,
            pauseLabel,
            playLabel,
            _: [
                { span: { class: 'carousel-icon-pause', 'aria-hidden': 'true' } },
                { span: { class: 'carousel-icon-play', 'aria-hidden': 'true' } },
            ],
        } }
    ]);
}

export default com(PlayPause);
