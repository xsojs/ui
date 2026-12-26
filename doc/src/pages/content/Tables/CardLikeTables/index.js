import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Table} from "@xso/ui";
import {simpleTable, wideTable} from "../helpers.js";

function CardLikeTables() {
    this.view(() => [
        { h3: { _: 'Card-like tables' } },
        { p: { _: 'Wrap a table in a bordered, rounded container to create a card-like appearance without nesting it in a card.' } },
        { h4: { _: 'With utilities' } },
        { p: { _: 'Combine border, rounded, and overflow-hidden utilities on a wrapper, and add mb-0 to remove the table’s bottom margin.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'border rounded overflow-hidden', _: [
                    simpleTable({ table: { striped: true, class: 'mb-0' } }),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Table} from "@xso/ui";

                function CardTableExample() {
                    this.view(() => [
                        { div: { class: 'border rounded overflow-hidden', _: [
                            { [Table]: { striped: true, class: 'mb-0', columns, dataSource } },
                        ] } },
                    ]);
                }

                export default com(CardTableExample);
            `
        } },
        { h4: { _: 'With .table-card' } },
        { p: { _: 'Set card to true to render .table-card. Combine card with responsive to keep wide tables scrollable.' } },
        { [ExampleBlock]: {
            example: [simpleTable({ table: { card: true, hover: true } })],
            code: `
                import com from "@xso/com";

                import {Table} from "@xso/ui";

                function CardTableExample() {
                    this.view(() => [
                        { [Table]: { card: true, hover: true, columns, dataSource } },
                    ]);
                }

                export default com(CardTableExample);
            `
        } },
        { [ExampleBlock]: {
            example: [wideTable({ table: { responsive: true, card: true, striped: true } })],
            code: `
                import com from "@xso/com";

                import {Table} from "@xso/ui";

                function ResponsiveCardTableExample() {
                    this.view(() => [
                        { [Table]: { responsive: true, card: true, striped: true, columns, dataSource } },
                    ]);
                }

                export default com(ResponsiveCardTableExample);
            `
        } },
    ]);
}

export default com(CardLikeTables);
