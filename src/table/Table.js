import com from "@xso/com";
import { isBoolean, isObject, isString } from "@xso/utils";

import baseProps from "../utils/baseProps";

import HeadCell from "./HeadCell";
import DataCell from "./DataCell";
import Head from "./Head";
import Body from "./Body";
import Foot from "./Foot";
import Row from "./Row";

function normalizeBreakpoint(key) {
    return key === 'xxl' ? '2xl' : key;
}

function responsiveClass(responsive) {
    if (!responsive) {
        return '';
    }
    if (isBoolean(responsive)) {
        return 'table-responsive';
    }
    if (isString(responsive)) {
        const legacy = responsive.match(/^table-responsive-(sm|md|lg|xl|2xl|xxl)$/);
        if (legacy) {
            return `${normalizeBreakpoint(legacy[1])}:table-responsive`;
        }
        if (responsive === 'xs' || responsive === 'default') {
            return 'table-responsive';
        }
        if (['sm', 'md', 'lg', 'xl', '2xl', 'xxl'].includes(responsive)) {
            return `${normalizeBreakpoint(responsive)}:table-responsive`;
        }
        return responsive;
    }
    if (isObject(responsive)) {
        const classes = [];
        for (const key of Object.keys(responsive)) {
            if (!responsive[key]) {
                continue;
            }
            if (key === 'xs' || key === 'default') {
                classes.push('table-responsive');
            } else {
                classes.push(`${normalizeBreakpoint(key)}:table-responsive`);
            }
        }
        return classes.join(' ');
    }
    return '';
}

function stackedClass(stacked) {
    if (!stacked) {
        return '';
    }
    if (isBoolean(stacked)) {
        return 'table-stacked';
    }
    if (isString(stacked)) {
        if (stacked === 'xs' || stacked === 'default') {
            return 'table-stacked';
        }
        if (['sm', 'md', 'lg', 'xl', '2xl', 'xxl'].includes(stacked)) {
            return `${normalizeBreakpoint(stacked)}:table-stacked`;
        }
        return stacked;
    }
    if (isObject(stacked)) {
        const classes = [];
        for (const key of Object.keys(stacked)) {
            if (!stacked[key]) {
                continue;
            }
            if (key === 'xs' || key === 'default') {
                classes.push('table-stacked');
            } else {
                classes.push(`${normalizeBreakpoint(key)}:table-stacked`);
            }
        }
        return classes.join(' ');
    }
    return '';
}

const Table = com(function Table(props) {
    const {
        mode = null, theme = null,
        light = false, dark = false,
        striped = false, stripedColumns = false,
        bordered = false, borderless = false, hover = false,
        small = false,
        alignMiddle = false, alignTop = false, alignBottom = false,
        responsive = false, stacked = false, card = false,
        caption = null, captionTop = false,
        head, columns, dataSource,
        _
    } = props;
    const variant = theme || mode;
    let cssClass = 'table';
    if (variant) {
        cssClass += ` theme-${variant}`;
    }
    if (striped) {
        cssClass += ' table-striped';
    }
    if (stripedColumns) {
        cssClass += ' table-striped-columns';
    }
    if (bordered) {
        cssClass += ' table-bordered';
    }
    if (borderless) {
        cssClass += ' table-borderless';
    }
    if (hover) {
        cssClass += ' table-hover';
    }
    if (small) {
        cssClass += ' table-sm';
    }
    if (alignMiddle) {
        cssClass += ' align-middle';
    } else if (alignTop) {
        cssClass += ' align-top';
    } else if (alignBottom) {
        cssClass += ' align-bottom';
    }
    if (captionTop) {
        cssClass += ' caption-top';
    }
    const stackedClasses = stackedClass(stacked);
    if (stackedClasses) {
        cssClass += ` ${stackedClasses}`;
    }
    const extraProps = {};
    if (dark) {
        extraProps['data-bs-theme'] = 'dark';
    } else if (light) {
        extraProps['data-bs-theme'] = 'light';
    }
    this.view(()=> {
        let content = _;
        if (columns && dataSource) {
            const cols = [];
            const rows = [];
            for (const column of columns) {
                cols.push({ [HeadCell]: {
                    col: true,
                    _: column.title
                } });
            }
            for (const data of dataSource) {
                const dataCells = [];
                for (const column of columns) {
                    dataCells.push({ [DataCell]: {
                        _: column.render ? column.render(data[column.key], data) : data[column.key]
                    } });
                }
                rows.push({ [Row]: {
                    _: dataCells
                } });
            }
            content = [
                caption ? { caption: { _: caption } } : null,
                { [Head]: {
                    ...(head ? head : {}),
                    _: { [Row]: {
                        _: cols
                    } }
                } },
                { [Body]: {
                    _: rows
                } }
            ].filter(Boolean);
        } else if (caption) {
            const raw = Array.isArray(_) ? _ : (_ !== undefined && _ !== null ? [_] : []);
            content = [{ caption: { _: caption } }, ...raw];
        }
        const table = { table: {
            ...baseProps(props, { class: cssClass }),
            ...extraProps,
            ...(content !== undefined ? { _: content } : {})
        } };
        const wrapperClasses = [];
        const responsiveClasses = responsiveClass(responsive);
        if (responsiveClasses) {
            wrapperClasses.push(responsiveClasses);
        }
        if (card) {
            wrapperClasses.push('table-card');
        }
        if (wrapperClasses.length > 0) {
            return [
                { div: {
                    class: wrapperClasses.join(' '),
                    _: table
                } }
            ];
        }
        return [table];
    });
});

Table.Head = Head;
Table.Body = Body;
Table.Foot = Foot;
Table.Row = Row;
Table.HeadCell = HeadCell;
Table.DataCell = DataCell;

export default Table;
