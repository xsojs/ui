import com from "@xso/com";

import baseProps from "../utils/baseProps";
import {tableCellClass} from "./tableClasses";

function Row(props) {
    const { _ } = props;
    this.view(()=> [
        { tr: {
            ...baseProps(props, { class: tableCellClass(props) }),
            _
        } }
    ]);
};

export default com(Row);
