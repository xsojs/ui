import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {simpleTable} from "../helpers.js";

function tableCode(props) {
    return `
        import com from "@xso/com";

        import {Table} from "@xso/ui";

        function TableExample() {
            this.view(() => [
                { [Table]: { ${props}, columns, dataSource } },
            ]);
        }

        export default com(TableExample);
    `;
}

function TableBorders() {
    this.view(() => [
        { h3: { _: 'Table borders' } },
        { h4: { _: 'Bordered tables' } },
        { p: { _: 'Set bordered to true to add borders on all sides of the table and cells. Add border utility classes with class to change the border color.' } },
        { [ExampleBlock]: {
            example: [simpleTable({ table: { bordered: true } })],
            code: tableCode('bordered: true'),
        } },
        { [ExampleBlock]: {
            example: [simpleTable({ table: { bordered: true, class: 'border-primary' } })],
            code: tableCode("bordered: true, class: 'border-primary'"),
        } },
        { h4: { _: 'Tables without borders' } },
        { p: { _: 'Set borderless to true to remove table borders.' } },
        { [ExampleBlock]: {
            example: [simpleTable({ table: { borderless: true } })],
            code: tableCode('borderless: true'),
        } },
        { [ExampleBlock]: {
            example: [simpleTable({ table: { borderless: true, dark: true } })],
            code: tableCode('borderless: true, dark: true'),
        } },
    ]);
}

export default com(TableBorders);
