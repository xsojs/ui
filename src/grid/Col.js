import com from "@xso/com";

import baseProps from "../utils/baseProps";
import gridCSSClass from "../utils/gridCSSClass";

function Col(props) {
    const { _ } = props;
    let cssClass = gridCSSClass.col(props);
    if (!cssClass) {
        cssClass = 'col';
    }
    this.view(()=> [
        { div: {
            ...baseProps(props, { class: cssClass }),
            _
        } }
    ]);
}

export default com(Col);
