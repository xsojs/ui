import com from "@xso/com";

import baseProps from "../utils/baseProps";

function ImgOverlay(props) {
    const { _ } = props;
    this.view(()=> [
        { div: {
            ...baseProps(props, { class: 'card-img-overlay' }),
            _
        } }
    ]);
}

export default com(ImgOverlay);
