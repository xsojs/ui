import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Table} from "@xso/ui";

const rows = [
    {
        name: 'backdrop',
        type: "boolean or 'static'",
        default: 'true',
        description: 'Includes a backdrop element. Specify static for a backdrop which doesn’t close on click.',
    },
    {
        name: 'keyboard',
        type: 'boolean',
        default: 'true',
        description: 'Closes the component when escape key is pressed.',
    },
    {
        name: 'focus',
        type: 'boolean',
        default: 'true',
        description: 'Puts the focus on the component when initialized.',
    },
];

function StackedTables() {
    this.view(() => [
        { h3: { _: 'Stacked tables' } },
        { p: { _: 'Set stacked to true to convert rows into stacked blocks, or use a responsive object such as { md: true } to stack below a container width. Wrap the table with responsive so the wrapper provides the container query context. Use dataCell on Table.DataCell to define labels for stacked rows.' } },
        { [ExampleBlock]: {
            example: [
                { [Table]: { responsive: true, stacked: { md: true }, _: [
                    { [Table.Head]: { _: { [Table.Row]: { _: [
                        { [Table.HeadCell]: { col: true, _: 'Name' } },
                        { [Table.HeadCell]: { col: true, _: 'Type' } },
                        { [Table.HeadCell]: { col: true, _: 'Default' } },
                        { [Table.HeadCell]: { col: true, _: 'Description' } },
                    ] } } } },
                    { [Table.Body]: { _: rows.map((row) => ({
                        [Table.Row]: { _: [
                            { [Table.DataCell]: { dataCell: 'Name', _: row.name } },
                            { [Table.DataCell]: { dataCell: 'Type', _: row.type } },
                            { [Table.DataCell]: { dataCell: 'Default', _: row.default } },
                            { [Table.DataCell]: { dataCell: 'Description', _: row.description } },
                        ] }
                    })) } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Table} from "@xso/ui";

                function StackedTableExample() {
                    this.view(() => [
                        { [Table]: { responsive: true, stacked: { md: true }, _: [
                            { [Table.Head]: { _: '...' } },
                            { [Table.Body]: { _: [
                                { [Table.Row]: { _: [
                                    { [Table.DataCell]: { dataCell: 'Name', _: 'backdrop' } },
                                    { [Table.DataCell]: { dataCell: 'Type', _: "boolean or 'static'" } },
                                ] } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(StackedTableExample);
            `
        } },
    ]);
}

export default com(StackedTables);
