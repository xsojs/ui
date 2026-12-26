import {Table} from "@xso/ui";

export const users = [
    { id: '1', first: 'Mark', last: 'Otto', handle: '@mdo' },
    { id: '2', first: 'Jacob', last: 'Thornton', handle: '@fat' },
    { id: '3', first: 'John', last: 'Doe', handle: '@social' },
];

export function head(columns = ['#', 'First', 'Last', 'Handle'], props = {}) {
    return { [Table.Head]: {
        ...props,
        _: { [Table.Row]: { _: columns.map((column) => {
            if (typeof column === 'object') {
                const { _: label, ...columnProps } = column;
                return { [Table.HeadCell]: { col: true, ...columnProps, _: label } };
            }
            return { [Table.HeadCell]: { col: true, _: column } };
        }) } },
    } };
}

export function body({
    rows = users,
    rowProps = null,
    cellProps = null,
    props = {},
} = {}) {
    return { [Table.Body]: {
        ...props,
        _: rows.map((row, rowIndex) => {
            const rowExtra = typeof rowProps === 'function' ? rowProps(row, rowIndex) : (rowProps || {});
            const cellExtra = (cellIndex)=> typeof cellProps === 'function' ? cellProps(row, rowIndex, cellIndex) : {};
            return { [Table.Row]: {
                ...rowExtra,
                _: [
                    { [Table.HeadCell]: { row: true, ...cellExtra(0), _: row.id } },
                    { [Table.DataCell]: { ...cellExtra(1), _: row.first } },
                    { [Table.DataCell]: { ...cellExtra(2), _: row.last } },
                    { [Table.DataCell]: { ...cellExtra(3), _: row.handle } },
                ],
            } };
        }),
    } };
}

export function simpleTable({
    table = {},
    columns = ['#', 'First', 'Last', 'Handle'],
    rows = users,
    rowProps = null,
    cellProps = null,
    headProps = {},
    bodyProps = {},
} = {}) {
    return { [Table]: {
        ...table,
        _: [
            head(columns, headProps),
            body({ rows, rowProps, cellProps, props: bodyProps }),
        ],
    } };
}

export function wideTable({ table = {} } = {}) {
    const columns = ['#', ...Array(9).fill('Heading')];
    return { [Table]: {
        ...table,
        _: [
            head(columns),
            { [Table.Body]: { _: users.map((row) => ({
                [Table.Row]: { _: [
                    { [Table.HeadCell]: { row: true, _: row.id } },
                    ...Array(9).fill(null).map(() => ({ [Table.DataCell]: { _: 'Cell' } })),
                ] }
            })) } },
        ],
    } };
}
