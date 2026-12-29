import com from '@xso/com';
import {Table} from "@xso/ui";

const props = [
    { name: 'tag', type: 'string', default: "'span'", description: 'Element used for the placeholder.' },
    { name: 'size', type: 'string', default: 'null', description: 'Set to xs, sm, or lg for smaller or larger placeholders.' },
    { name: 'width', type: 'string, number', default: 'null', description: 'Applies an inline width style. Numbers are treated as pixels.' },
    { name: 'height', type: 'string, number', default: 'null', description: 'Applies an inline height style. Numbers are treated as pixels.' },
    { name: 'theme', type: 'string', default: 'null', description: 'Applies a Bootstrap bg-* background class. mode is accepted as an alias.' },
    { name: 'background', type: 'string', default: 'null', description: 'Applies an inline background-color style.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Adds .disabled and defaults aria-disabled to true for button-like placeholders.' },
    { name: 'ariaHidden', type: 'boolean, string', default: 'true', description: 'Sets aria-hidden. Placeholders are hidden from assistive technologies by default.' },
    { name: 'ariaDisabled', type: 'boolean, string', default: 'null', description: 'Sets aria-disabled explicitly.' },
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
        { h4: { _: 'Placeholder props' } },
        table(['Prop', 'Type', 'Default', 'Description'], props.map(({ name, type, default: defaultValue, description }) => [
            { code: { _: name } },
            type,
            { code: { _: defaultValue } },
            description,
        ])),
        { h4: { _: 'Animation wrappers' } },
        { p: { _: 'Placeholder has no animation prop. Add .placeholder-wave, .placeholder-pulse, or .placeholder-glow to a parent element through its class prop, and add .placeholder-wave directly to an inline text element for animated text.' } },
        { h4: { _: 'JavaScript behavior' } },
        { p: { _: 'Placeholders are CSS-only and require no JavaScript plugin, data attributes, or initialization. Use application JavaScript to toggle placeholder visibility and swap in loaded content.' } },
    ]);
}

export default com(Usage);
