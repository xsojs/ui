import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Table} from "@xso/ui";
import {simpleTable} from "../helpers.js";

function tableCode(props) {
    return `
        import com from "@xso/com";

        import {Table} from "@xso/ui";

        function TableExample() {
            this.view(() => [
                { [Table]: {
                    ${props},
                    columns: [
                        { key: 'id', title: '#' },
                        { key: 'first', title: 'First' },
                        { key: 'last', title: 'Last' },
                        { key: 'handle', title: 'Handle' },
                    ],
                    dataSource: [
                        { id: '1', first: 'Mark', last: 'Otto', handle: '@mdo' },
                        { id: '2', first: 'Jacob', last: 'Thornton', handle: '@fat' },
                        { id: '3', first: 'John', last: 'Doe', handle: '@social' },
                    ],
                } },
            ]);
        }

        export default com(TableExample);
    `;
}

function AccentedTables() {
    this.view(() => [
        { h3: { _: 'Accented tables' } },
        { h4: { _: 'Striped rows' } },
        { p: { _: 'Set striped to true to add zebra-striping to body rows.' } },
        { [ExampleBlock]: {
            example: [simpleTable({ table: { striped: true } })],
            code: tableCode('striped: true'),
        } },
        { [ExampleBlock]: {
            example: [simpleTable({ table: { striped: true, dark: true } })],
            code: tableCode('striped: true, dark: true'),
        } },
        { h4: { _: 'Striped columns' } },
        { p: { _: 'Set stripedColumns to true to add zebra-striping to table columns. Both striped and stripedColumns can be combined with theme and dark props.' } },
        { [ExampleBlock]: {
            example: [simpleTable({ table: { stripedColumns: true } })],
            code: tableCode('stripedColumns: true'),
        } },
        { [ExampleBlock]: {
            example: [simpleTable({ table: { stripedColumns: true, dark: true } })],
            code: tableCode('stripedColumns: true, dark: true'),
        } },
        { p: { _: 'These classes can also be added to table variants:' } },
        { [ExampleBlock]: {
            example: [simpleTable({ table: { theme: 'success', striped: true } })],
            code: tableCode("theme: 'success', striped: true"),
        } },
        { [ExampleBlock]: {
            example: [simpleTable({ table: { theme: 'success', stripedColumns: true } })],
            code: tableCode("theme: 'success', stripedColumns: true"),
        } },
        { h4: { _: 'Hoverable rows' } },
        { p: { _: 'Set hover to true to enable a hover state on body rows. Hoverable rows can also be combined with striped rows.' } },
        { [ExampleBlock]: {
            example: [simpleTable({ table: { hover: true } })],
            code: tableCode('hover: true'),
        } },
        { [ExampleBlock]: {
            example: [simpleTable({ table: { hover: true, dark: true } })],
            code: tableCode('hover: true, dark: true'),
        } },
        { [ExampleBlock]: {
            example: [simpleTable({ table: { striped: true, hover: true } })],
            code: tableCode('striped: true, hover: true'),
        } },
        { h4: { _: 'Active tables' } },
        { p: { _: 'Set active on Table.Row or Table.DataCell to highlight a row or cell.' } },
        { [ExampleBlock]: {
            example: [simpleTable({
                table: {},
                rowProps: (row, index) => index === 0 ? { active: true } : {},
                cellProps: (row, rowIndex, cellIndex) => rowIndex === 2 && cellIndex === 3 ? { active: true } : {},
            })],
            code: `
                import com from "@xso/com";

                import {Table} from "@xso/ui";

                function ActiveTableExample() {
                    this.view(() => [
                        { [Table]: { _: [
                            { [Table.Body]: { _: [
                                { [Table.Row]: { active: true, _: [
                                    { [Table.HeadCell]: { row: true, _: '1' } },
                                    { [Table.DataCell]: { _: 'Mark' } },
                                    { [Table.DataCell]: { _: 'Otto' } },
                                    { [Table.DataCell]: { _: '@mdo' } },
                                ] } },
                                { [Table.Row]: { _: [
                                    { [Table.HeadCell]: { row: true, _: '3' } },
                                    { [Table.DataCell]: { _: 'John' } },
                                    { [Table.DataCell]: { _: 'Doe' } },
                                    { [Table.DataCell]: { active: true, _: '@social' } },
                                ] } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(ActiveTableExample);
            `
        } },
        { [ExampleBlock]: {
            example: [simpleTable({
                table: { dark: true },
                rowProps: (row, index) => index === 0 ? { active: true } : {},
                cellProps: (row, rowIndex, cellIndex) => rowIndex === 2 && cellIndex === 3 ? { active: true } : {},
            })],
            code: tableCode('dark: true').replace('dark: true,', 'dark: true,\n                    // Use active on Table.Row or Table.DataCell'),
        } },
        { h4: { _: 'How do the variants and accented tables work?' } },
        { p: { _: 'Variant classes set theme background and foreground variables on the table, row, or cell. Striped, hover, and active states layer translucent colors over those backgrounds, and borders use the theme border variable when a theme class is present.' } },
    ]);
}

export default com(AccentedTables);
