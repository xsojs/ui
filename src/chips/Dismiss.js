import com from "@xso/com";
import {isFunction} from "@xso/utils";

import baseProps from "../utils/baseProps";

function Dismiss(props) {
    const {
        label = 'Remove',
        icon = null,
        onDismiss = null,
        disabled = false,
        _
    } = props;
    const iconContent = (icon !== null && icon !== undefined && icon !== true)
        ? icon
        : { svg: {
            xmlns: 'http://www.w3.org/2000/svg',
            width: 16,
            height: 16,
            viewBox: '0 0 16 16',
            fill: 'none',
            stroke: 'currentColor',
            'stroke-width': 2,
            'stroke-linecap': 'round',
            'aria-hidden': 'true',
            _: [
                { line: { x1: 4, y1: 4, x2: 12, y2: 12 } },
                { line: { x1: 12, y1: 4, x2: 4, y2: 12 } },
            ],
        } };
    const handleClick = (event) => {
        const chip = event.currentTarget.closest('.chip');
        if (isFunction(onDismiss)) {
            onDismiss(event, chip);
        }
        if (!event.defaultPrevented && chip) {
            chip.remove();
        }
    };
    const extraProps = {
        type: 'button',
        'aria-label': label,
    };
    if (disabled) {
        extraProps.disabled = true;
    }
    this.view(()=> [
        { button: {
            ...extraProps,
            ...baseProps(props, { class: 'chip-dismiss' }),
            onClick: handleClick,
            _: (_ !== undefined && _ !== null) ? _ : iconContent
        } }
    ]);
}

export default com(Dismiss);
