import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {simpleTable} from "../helpers.js";

function SmallTables() {
    this.view(() => [
        { h3: { _: 'Small tables' } },
        { p: { _: 'Set small to true to render .table-sm and reduce cell padding.' } },
        { [ExampleBlock]: {
            example: [simpleTable({ table: { small: true } })],
            code: `
                import com from "@xso/com";

                import {Table} from "@xso/ui";

                function SmallTableExample() {
                    this.view(() => [
                        { [Table]: { small: true, columns, dataSource } },
                    ]);
                }

                export default com(SmallTableExample);
            `
        } },
        { [ExampleBlock]: {
            example: [simpleTable({ table: { small: true, dark: true } })],
            code: `
                import com from "@xso/com";

                import {Table} from "@xso/ui";

                function SmallDarkTableExample() {
                    this.view(() => [
                        { [Table]: { small: true, dark: true, columns, dataSource } },
                    ]);
                }

                export default com(SmallDarkTableExample);
            `
        } },
    ]);
}

export default com(SmallTables);
