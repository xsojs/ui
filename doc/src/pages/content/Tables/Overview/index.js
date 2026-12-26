import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {simpleTable} from "../helpers.js";

function Overview() {
    this.view(() => [
        { h3: { _: 'Overview' } },
        { p: { _: 'Tables are opt-in. Use Table to render a .table element with optional modifiers, or compose Table.Head, Table.Body, Table.Row, Table.HeadCell, and Table.DataCell for full control.' } },
        { [ExampleBlock]: {
            example: [simpleTable()],
            code: `
                import com from "@xso/com";

                import {Table} from "@xso/ui";

                function TableExample() {
                    this.view(() => [
                        { [Table]: {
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
            `
        } },
    ]);
}

export default com(Overview);
