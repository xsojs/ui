import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Table} from "@xso/ui";
import {openDialogButton, dialogExample} from "../helpers";

const sizeOptions = [
    { id: 'dialogSize2xl', size: '2xl', label: 'Extra extra large dialog', title: 'Extra extra large dialog', className: 'dialog-2xl', width: '1440px' },
    { id: 'dialogSizeXl', size: 'xl', label: 'Extra large dialog', title: 'Extra large dialog', className: 'dialog-xl', width: '1140px' },
    { id: 'dialogSizeLg', size: 'lg', label: 'Large dialog', title: 'Large dialog', className: 'dialog-lg', width: '800px' },
    { id: 'dialogSizeDefault', size: null, label: 'Default dialog', title: 'Medium (default) dialog', className: '—', width: '500px' },
    { id: 'dialogSizeSm', size: 'sm', label: 'Small dialog', title: 'Small dialog', className: 'dialog-sm', width: '280px' },
];

function Sizes() {
    this.view(() => [
        { h3: { _: 'Optional sizes' } },
        { p: { _: 'Set size to sm, lg, xl, or 2xl. The default dialog is 500px wide, and every size adapts to the viewport to avoid horizontal scrollbars on narrow screens.' } },
        { [Table]: { _: [
            { thead: { _: { tr: { _: [
                { th: { scope: 'col', _: 'Size' } },
                { th: { scope: 'col', _: 'Size prop' } },
                { th: { scope: 'col', _: 'Class' } },
                { th: { scope: 'col', _: 'Dialog max-width' } },
            ] } } } },
            { tbody: { _: sizeOptions.map(({ size, label, className, width }) => ({
                tr: { _: [
                    { td: { _: label } },
                    { td: { _: size ? { code: { _: `'${size}'` } } : 'Default' } },
                    { td: { _: { code: { _: className } } } },
                    { td: { _: width } },
                ] },
            })) } },
        ] } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex flex-wrap gap-2', _: sizeOptions.map(({ id, label }) => openDialogButton(`#${id}`, label)) } },
                ...sizeOptions.map(({ id, size, title }) => dialogExample({
                    id,
                    title,
                    size,
                    footer: null,
                    body: { p: { _: size
                        ? `This is a dialog using the ${size} size.`
                        : 'This is a medium (default) dialog with no size modifier.' } },
                })),
            ],
            code: `
                import com from "@xso/com";

                import {Button, Dialog} from "@xso/ui";

                function DialogSizesExample() {
                    this.view(() => [
                        { [Button]: { mode: 'solid', theme: 'primary', toggle: 'dialog', target: '#sizeSmDialog', _: 'Small dialog' } },
                        { [Dialog]: {
                            id: 'sizeSmDialog',
                            size: 'sm',
                            ariaLabelledBy: 'sizeSmDialogLabel',
                            _: [
                                { [Dialog.Header]: { _: [
                                    { [Dialog.Title]: { id: 'sizeSmDialogLabel', _: 'Small dialog' } },
                                    { [Button.Close]: { dismiss: 'dialog' } },
                                ] } },
                                { [Dialog.Body]: { _: { p: { _: 'This is a dialog using the sm size.' } } } },
                            ],
                        } },
                        // Repeat for size: 'lg', 'xl', and '2xl'. Omit size for the default width.
                    ]);
                }

                export default com(DialogSizesExample);
            `
        } },
    ]);
}

export default com(Sizes);
