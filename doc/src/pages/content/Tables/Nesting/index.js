import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Table} from "@xso/ui";

function Nesting() {
    this.view(() => [
        { h3: { _: 'Nesting' } },
        { p: { _: 'Nest a Table inside a Table.DataCell. Border styles, active states, and table variants are not inherited by nested tables.' } },
        { [ExampleBlock]: {
            example: [
                { [Table]: { striped: true, bordered: true, _: [
                    { [Table.Head]: { _: { [Table.Row]: { _: [
                        { [Table.HeadCell]: { col: true, _: '#' } },
                        { [Table.HeadCell]: { col: true, _: 'First' } },
                        { [Table.HeadCell]: { col: true, _: 'Last' } },
                        { [Table.HeadCell]: { col: true, _: 'Handle' } },
                    ] } } } },
                    { [Table.Body]: { _: [
                        { [Table.Row]: { _: [
                            { [Table.HeadCell]: { row: true, _: '1' } },
                            { [Table.DataCell]: { _: 'Mark' } },
                            { [Table.DataCell]: { _: 'Otto' } },
                            { [Table.DataCell]: { _: '@mdo' } },
                        ] } },
                        { [Table.Row]: { _: [
                            { [Table.DataCell]: { colSpan: 4, _: { [Table]: { class: 'mb-0', _: [
                                { [Table.Head]: { _: { [Table.Row]: { _: [
                                    { [Table.HeadCell]: { col: true, _: 'Header' } },
                                    { [Table.HeadCell]: { col: true, _: 'Header' } },
                                    { [Table.HeadCell]: { col: true, _: 'Header' } },
                                ] } } } },
                                { [Table.Body]: { _: [
                                    { [Table.Row]: { _: [
                                        { [Table.HeadCell]: { row: true, _: 'A' } },
                                        { [Table.DataCell]: { _: 'First' } },
                                        { [Table.DataCell]: { _: 'Last' } },
                                    ] } },
                                    { [Table.Row]: { _: [
                                        { [Table.HeadCell]: { row: true, _: 'B' } },
                                        { [Table.DataCell]: { _: 'First' } },
                                        { [Table.DataCell]: { _: 'Last' } },
                                    ] } },
                                    { [Table.Row]: { _: [
                                        { [Table.HeadCell]: { row: true, _: 'C' } },
                                        { [Table.DataCell]: { _: 'First' } },
                                        { [Table.DataCell]: { _: 'Last' } },
                                    ] } },
                                ] } },
                            ] } } } },
                        ] } },
                        { [Table.Row]: { _: [
                            { [Table.HeadCell]: { row: true, _: '3' } },
                            { [Table.DataCell]: { _: 'John' } },
                            { [Table.DataCell]: { _: 'Doe' } },
                            { [Table.DataCell]: { _: '@social' } },
                        ] } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Table} from "@xso/ui";

                function NestedTableExample() {
                    this.view(() => [
                        { [Table]: { striped: true, bordered: true, _: [
                            { [Table.Body]: { _: [
                                { [Table.Row]: { _: [
                                    { [Table.DataCell]: { colSpan: 4, _: { [Table]: { class: 'mb-0', _: [
                                        { [Table.Head]: { _: '...' } },
                                        { [Table.Body]: { _: '...' } },
                                    ] } } } },
                                ] } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NestedTableExample);
            `
        } },
        { h4: { _: 'How nesting works' } },
        { p: { _: 'Bootstrap targets direct table cells with a child combinator selector, so parent table styles do not leak into nested tables. Rows added directly to a table are wrapped in tbody by the browser, keeping the selector effective.' } },
    ]);
}

export default com(Nesting);
