import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Table} from "@xso/ui";
import {head, body} from "../helpers.js";

function Footer() {
    this.view(() => [
        { h3: { _: 'Footer' } },
        { p: { _: 'Use Table.Foot with Table.Row and Table.DataCell to add a footer section to a table.' } },
        { [ExampleBlock]: {
            example: [
                { [Table]: { _: [
                    head(),
                    body(),
                    { [Table.Foot]: { _: { [Table.Row]: { _: [
                        { [Table.DataCell]: { _: 'Footer' } },
                        { [Table.DataCell]: { _: 'Footer' } },
                        { [Table.DataCell]: { _: 'Footer' } },
                        { [Table.DataCell]: { _: 'Footer' } },
                    ] } } } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Table} from "@xso/ui";

                function FooterTableExample() {
                    this.view(() => [
                        { [Table]: { _: [
                            { [Table.Head]: { _: '...' } },
                            { [Table.Body]: { _: '...' } },
                            { [Table.Foot]: { _: { [Table.Row]: { _: [
                                { [Table.DataCell]: { _: 'Footer' } },
                                { [Table.DataCell]: { _: 'Footer' } },
                                { [Table.DataCell]: { _: 'Footer' } },
                                { [Table.DataCell]: { _: 'Footer' } },
                            ] } } } },
                        ] } },
                    ]);
                }

                export default com(FooterTableExample);
            `
        } },
    ]);
}

export default com(Footer);
