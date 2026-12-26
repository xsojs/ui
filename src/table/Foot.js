import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Foot(props) {
    const { divider = false, groupDivider = false, _ } = props;
    let cssClass = '';
    if (divider || groupDivider) {
        cssClass = 'table-group-divider';
    }
    this.view(()=> [
        { tfoot: {
            ...baseProps(props, { class: cssClass }),
            _
        } }
    ]);
};

export default com(Foot);
