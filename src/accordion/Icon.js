import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Icon(props) {
    this.view(()=> [
        { svg: {
            ...baseProps(props, { class: 'accordion-icon' }),
            viewBox: '0 0 16 16',
            fill: 'none',
            stroke: 'currentColor',
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round',
            _: { path: { d: 'm2 5 6 6 6-6' } }
        } }
    ]);
}

export default com(Icon);
