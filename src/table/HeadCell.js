import com from "@xso/com";

import baseProps from "../utils/baseProps";
import {tableCellClass} from "./tableClasses";

function HeadCell(props) {
    const {
        row = false, col = false,
        dataCell, colSpan, rowSpan,
        _
    } = props;
    let { scope } = props;
    if (row) {
        scope = 'row';
    }
    if (col) {
        scope = 'col';
    }
    const extraProps = {};
    if (scope !== undefined && scope !== null) {
        extraProps.scope = scope;
    }
    if (dataCell !== undefined && dataCell !== null) {
        extraProps['data-cell'] = dataCell;
    }
    if (colSpan !== undefined && colSpan !== null) {
        extraProps.colspan = colSpan;
    }
    if (rowSpan !== undefined && rowSpan !== null) {
        extraProps.rowspan = rowSpan;
    }
    this.view(()=> [
        { th: {
            ...extraProps,
            ...baseProps(props, { class: tableCellClass(props) }),
            _
        } }
    ]);
};

export default com(HeadCell);
