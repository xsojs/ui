import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Container} from "@xso/ui";

const responsive = [
    { span: 'sm', label: '100% wide until small breakpoint' },
    { span: 'md', label: '100% wide until medium breakpoint' },
    { span: 'lg', label: '100% wide until large breakpoint' },
    { span: 'xl', label: '100% wide until extra large breakpoint' },
    { span: '2xl', label: '100% wide until extra extra large breakpoint' },
];

function ResponsiveContainers() {
    this.view(() => [
        { h3: { _: 'Responsive containers' } },
        { p: { _: 'Set span to a breakpoint name to render a responsive container. It stays 100% wide until that breakpoint and then scales with the higher breakpoints.' } },
        { [ExampleBlock]: {
            example: responsive.map(({ span, label }) => ({
                [Container]: {
                    span,
                    class: 'border p-2 mb-2',
                    _: label,
                },
            })),
            code: `
                import com from "@xso/com";

                import {Container} from "@xso/ui";

                function ContainerExample() {
                    this.view(() => [
                        { [Container]: { span: 'sm', _: '100% wide until small breakpoint' } },
                        { [Container]: { span: 'md', _: '100% wide until medium breakpoint' } },
                        { [Container]: { span: 'lg', _: '100% wide until large breakpoint' } },
                        { [Container]: { span: 'xl', _: '100% wide until extra large breakpoint' } },
                        { [Container]: { span: '2xl', _: '100% wide until extra extra large breakpoint' } },
                    ]);
                }

                export default com(ContainerExample);
            `
        } },
    ]);
}

export default com(ResponsiveContainers);
