import com from "@xso/com";

import baseProps from "../utils/baseProps";

function OverlayControls(props) {
    const { tag = 'div', _ } = props;
    this.view(() => [
        { [tag]: {
            ...baseProps(props, { class: 'carousel-overlay-controls' }),
            _
        } }
    ]);
}

export default com(OverlayControls);
