import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {simpleTable} from "../helpers.js";

function Caption() {
    this.view(() => [
        { h3: { _: 'Caption' } },
        { p: { _: 'Use the caption prop to add a table caption. Set captionTop to true to move the caption above the table with .caption-top.' } },
        { [ExampleBlock]: {
            example: [simpleTable({ table: { caption: 'List of users', captionTop: true } })],
            code: `
                import com from "@xso/com";

                import {Table} from "@xso/ui";

                function CaptionTableExample() {
                    this.view(() => [
                        { [Table]: {
                            caption: 'List of users',
                            captionTop: true,
                            columns,
                            dataSource,
                        } },
                    ]);
                }

                export default com(CaptionTableExample);
            `
        } },
    ]);
}

export default com(Caption);
