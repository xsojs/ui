import com from "@xso/com";

import baseProps from "../utils/baseProps";
import {tableCellClass} from "./tableClasses";

function DataCell(props) {
    const {
        dataCell, colSpan, rowSpan,
        _
    } = props;
    const extraProps = {};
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
        { td: {
            ...extraProps,
            ...baseProps(props, { class: tableCellClass(props) }),
            _
        } }
    ]);
};

export default com(DataCell);
