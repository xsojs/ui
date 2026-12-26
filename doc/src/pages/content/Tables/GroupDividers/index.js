import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {simpleTable} from "../helpers.js";

function GroupDividers() {
    this.view(() => [
        { h3: { _: 'Table group dividers' } },
        { p: { _: 'Set groupDivider on Table.Body or Table.Foot to add a thicker border between table groups.' } },
        { [ExampleBlock]: {
            example: [simpleTable({ bodyProps: { groupDivider: true } })],
            code: `
                import com from "@xso/com";

                import {Table} from "@xso/ui";

                function DividerTableExample() {
                    this.view(() => [
                        { [Table]: { _: [
                            { [Table.Head]: { _: '...' } },
                            { [Table.Body]: { groupDivider: true, _: '...' } },
                        ] } },
                    ]);
                }

                export default com(DividerTableExample);
            `
        } },
    ]);
}

export default com(GroupDividers);
