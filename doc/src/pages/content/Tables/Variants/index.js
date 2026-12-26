import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Table} from "@xso/ui";

const themes = [
    { theme: 'primary', label: 'Primary' },
    { theme: 'accent', label: 'Accent' },
    { theme: 'success', label: 'Success' },
    { theme: 'danger', label: 'Danger' },
    { theme: 'warning', label: 'Warning' },
    { theme: 'info', label: 'Info' },
    { theme: 'inverse', label: 'Inverse' },
    { theme: 'secondary', label: 'Secondary' },
];

function row(label, theme) {
    return { [Table.Row]: {
        ...(theme ? { theme } : {}),
        _: [
            { [Table.HeadCell]: { row: true, _: label } },
            { [Table.DataCell]: { _: 'Cell' } },
            { [Table.DataCell]: { _: 'Cell' } },
        ],
    } };
}

function Variants() {
    this.view(() => [
        { h3: { _: 'Variants' } },
        { p: { _: 'Use theme on Table, Table.Row, or Table.DataCell to apply Bootstrap theme color classes. Use mode as an alias for theme.' } },
        { [ExampleBlock]: {
            example: [
                { [Table]: { _: [
                    { [Table.Head]: { _: { [Table.Row]: { _: [
                        { [Table.HeadCell]: { col: true, _: 'Class' } },
                        { [Table.HeadCell]: { col: true, _: 'Heading' } },
                        { [Table.HeadCell]: { col: true, _: 'Heading' } },
                    ] } } } },
                    { [Table.Body]: { _: [
                        row('Default'),
                        ...themes.map(({ theme, label }) => row(label, theme)),
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Table} from "@xso/ui";

                function VariantsExample() {
                    this.view(() => [
                        { [Table]: { _: [
                            { [Table.Head]: { _: { [Table.Row]: { _: [
                                { [Table.HeadCell]: { col: true, _: 'Class' } },
                                { [Table.HeadCell]: { col: true, _: 'Heading' } },
                                { [Table.HeadCell]: { col: true, _: 'Heading' } },
                            ] } } } },
                            { [Table.Body]: { _: [
                                { [Table.Row]: { _: [
                                    { [Table.HeadCell]: { row: true, _: 'Default' } },
                                    { [Table.DataCell]: { _: 'Cell' } },
                                    { [Table.DataCell]: { _: 'Cell' } },
                                ] } },
                                { [Table.Row]: { theme: 'primary', _: [
                                    { [Table.HeadCell]: { row: true, _: 'Primary' } },
                                    { [Table.DataCell]: { _: 'Cell' } },
                                    { [Table.DataCell]: { _: 'Cell' } },
                                ] } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(VariantsExample);
            `
        } },
        { div: { class: 'alert theme-info', role: 'alert', _: [
            { strong: { _: 'Accessibility tip: Using color to convey meaning' } },
            { p: { class: 'mb-0', _: 'Color is visual only. Make sure the table’s meaning is clear from its content or add hidden text when needed.' } },
        ] } },
    ]);
}

export default com(Variants);
