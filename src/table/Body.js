import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Body(props) {
    const { divider = false, groupDivider = false, _ } = props;
    let cssClass = '';
    if (divider || groupDivider) {
        cssClass = 'table-group-divider';
    }
    this.view(()=> [
        { tbody: {
            ...baseProps(props, { class: cssClass }),
            _
        } }
    ]);
};

export default com(Body);
