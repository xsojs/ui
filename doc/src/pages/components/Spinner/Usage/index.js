import com from '@xso/com';
import {Table} from "@xso/ui";

const props = [
    { name: 'tag', type: 'string', default: "'span'", description: 'Element used for the spinner.' },
    { name: 'type', type: 'string', default: "'border'", description: 'Spinner style: "border" for rotating border or "grow" for growing circle.' },
    { name: 'grow', type: 'boolean', default: 'false', description: 'Convenience alias for type: "grow".' },
    { name: 'size', type: 'string', default: 'null', description: 'Set to sm for a smaller spinner.' },
    { name: 'theme', type: 'string', default: 'null', description: 'Applies a Bootstrap fg-* text color class. mode is accepted as an alias.' },
    { name: 'width', type: 'string, number', default: 'null', description: 'Applies an inline width style. Numbers are treated as pixels.' },
    { name: 'height', type: 'string, number', default: 'null', description: 'Applies an inline height style. Numbers are treated as pixels.' },
    { name: 'label', type: 'string', default: "'Loading…'", description: 'Text for the visually hidden status label.' },
    { name: 'ariaHidden', type: 'boolean', default: 'false', description: 'Hides the spinner from assistive technology and omits the default role and hidden label.' },
    { name: 'role', type: 'string', default: 'null', description: 'Overrides the default "status" role.' },
];

function table(headers, rows) {
    return { [Table]: { _: [
        { thead: { _: { tr: { _: headers.map((header) => ({ th: { scope: 'col', _: header } })) } } } },
        { tbody: { _: rows.map((cells) => ({
            tr: { _: cells.map((cell) => ({ td: { _: cell } })) },
        })) } },
    ] } };
}

function Usage() {
    this.view(() => [
        { h3: { _: 'Usage' } },
        { h4: { _: 'Spinner props' } },
        table(['Prop', 'Type', 'Default', 'Description'], props.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'Custom spinners' } },
        { p: { _: 'Add the spinner-rotate class to an Icon component to animate a custom SVG spinner. The Icon component supports fill, stroke, strokeWidth, strokeLinecap, and strokeLinejoin props for custom SVG styling.' } },
        { h4: { _: 'JavaScript behavior' } },
        { p: { _: 'Spinner is CSS-only and requires no JavaScript plugin, data attributes, or initialization. Toggle loading visibility and status updates with your application JavaScript.' } },
    ]);
}

export default com(Usage);
