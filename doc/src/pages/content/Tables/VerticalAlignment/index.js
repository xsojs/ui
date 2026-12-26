import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Table} from "@xso/ui";

function cellText(value, source = 'the table') {
    return [
        'This cell inherits ',
        { code: { _: value } },
        ` from ${source}`,
    ];
}

function VerticalAlignment() {
    this.view(() => [
        { h3: { _: 'Vertical alignment' } },
        { p: { _: 'Set alignMiddle, alignTop, or alignBottom on Table to align cells globally. Set the same props on Table.Row or Table.DataCell to override alignment for a row or cell.' } },
        { [ExampleBlock]: {
            example: [
                { [Table]: {
                    responsive: true,
                    alignMiddle: true,
                    _: [
                        { [Table.Head]: { _: { [Table.Row]: { _: [
                            { [Table.HeadCell]: { col: true, class: 'w-25', _: 'Heading 1' } },
                            { [Table.HeadCell]: { col: true, class: 'w-25', _: 'Heading 2' } },
                            { [Table.HeadCell]: { col: true, class: 'w-25', _: 'Heading 3' } },
                            { [Table.HeadCell]: { col: true, class: 'w-25', _: 'Heading 4' } },
                        ] } } } },
                        { [Table.Body]: { _: [
                            { [Table.Row]: { _: [
                                { [Table.DataCell]: { _: cellText('vertical-align: middle;') } },
                                { [Table.DataCell]: { _: cellText('vertical-align: middle;') } },
                                { [Table.DataCell]: { _: cellText('vertical-align: middle;') } },
                                { [Table.DataCell]: { _: 'This here is some placeholder text, intended to take up quite a bit of vertical space, to demonstrate how the vertical alignment works in the preceding cells.' } },
                            ] } },
                            { [Table.Row]: { alignBottom: true, _: [
                                { [Table.DataCell]: { _: cellText('vertical-align: bottom;', 'the table row') } },
                                { [Table.DataCell]: { _: cellText('vertical-align: bottom;', 'the table row') } },
                                { [Table.DataCell]: { _: cellText('vertical-align: bottom;', 'the table row') } },
                                { [Table.DataCell]: { _: 'This here is some placeholder text, intended to take up quite a bit of vertical space, to demonstrate how the vertical alignment works in the preceding cells.' } },
                            ] } },
                            { [Table.Row]: { _: [
                                { [Table.DataCell]: { _: cellText('vertical-align: middle;') } },
                                { [Table.DataCell]: { _: cellText('vertical-align: middle;') } },
                                { [Table.DataCell]: { alignTop: true, _: 'This cell is aligned to the top.' } },
                                { [Table.DataCell]: { _: 'This here is some placeholder text, intended to take up quite a bit of vertical space, to demonstrate how the vertical alignment works in the preceding cells.' } },
                            ] } },
                        ] } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Table} from "@xso/ui";

                function VerticalAlignmentExample() {
                    this.view(() => [
                        { [Table]: { responsive: true, alignMiddle: true, _: [
                            { [Table.Head]: { _: { [Table.Row]: { _: [
                                { [Table.HeadCell]: { col: true, class: 'w-25', _: 'Heading 1' } },
                            ] } } } },
                            { [Table.Body]: { _: [
                                { [Table.Row]: { alignBottom: true, _: [
                                    { [Table.DataCell]: { _: 'Aligned bottom' } },
                                ] } },
                                { [Table.Row]: { _: [
                                    { [Table.DataCell]: { alignTop: true, _: 'Aligned top' } },
                                ] } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(VerticalAlignmentExample);
            `
        } },
    ]);
}

export default com(VerticalAlignment);
