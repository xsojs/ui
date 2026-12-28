import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Accordion} from "@xso/ui";

function Customize() {
    this.view(() => [
        { h3: { _: 'Customize' } },
        { h4: { _: 'Custom icons' } },
        { p: { _: 'Accordion.Header adds the default chevron icon. Set icon to false to remove it, or pass a custom icon object.' } },
        { [ExampleBlock]: {
            example: [
                { [Accordion]: { _: [
                    { [Accordion.Item]: { name: 'accordionCustomIcon', open: true, _: [
                        { [Accordion.Header]: { _: 'Accordion Item #1' } },
                        { [Accordion.Body]: { _: 'Default chevron icon.' } },
                    ] } },
                    { [Accordion.Item]: { name: 'accordionCustomIcon', _: [
                        { [Accordion.Header]: {
                            icon: { svg: {
                                class: 'accordion-icon',
                                viewBox: '0 0 16 16',
                                fill: 'none',
                                stroke: 'currentColor',
                                'stroke-linecap': 'round',
                                'stroke-linejoin': 'round',
                                _: { path: { d: 'm2 5 6 6 6-6' } },
                            } },
                            _: 'Accordion Item #2 with custom icon prop',
                        } },
                        { [Accordion.Body]: { _: 'Custom icon passed through Accordion.Header.' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Accordion} from "@xso/ui";

                function CustomIconExample() {
                    this.view(() => [
                        { [Accordion]: { _: [
                            { [Accordion.Item]: { _: [
                                { [Accordion.Header]: { _: 'Default icon' } },
                                { [Accordion.Body]: { _: 'Body content.' } },
                            ] } },
                            { [Accordion.Item]: { _: [
                                { [Accordion.Header]: {
                                    icon: { svg: {
                                        class: 'accordion-icon',
                                        viewBox: '0 0 16 16',
                                        fill: 'none',
                                        stroke: 'currentColor',
                                        _: { path: { d: 'm2 5 6 6 6-6' } },
                                    } },
                                    _: 'Custom icon',
                                } },
                                { [Accordion.Body]: { _: 'Body content.' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CustomIconExample);
            `
        } },
        { h4: { _: 'Events' } },
        { p: { _: 'Listen for the native toggle event on Accordion.Item details elements.' } },
        { pre: { _: { code: { _: [
            "const accordionItem = document.querySelector('.accordion-item')",
            "accordionItem.addEventListener('toggle', event => {",
            "  console.log(event.target.open ? 'Accordion opened' : 'Accordion closed')",
            '})',
        ].join('\n') } } } },
        { h4: { _: 'Programmatic control' } },
        { p: { _: 'Toggle accordion items programmatically with the native open property.' } },
        { pre: { _: { code: { _: [
            "const accordionItem = document.querySelector('.accordion-item')",
            'accordionItem.open = true',
            'accordionItem.open = false',
        ].join('\n') } } } },
    ]);
}

export default com(Customize);
