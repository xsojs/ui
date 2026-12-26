import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Container, Row, Col} from "@xso/ui";

function cells(count) {
    return Array.from({ length: count }, () => ({
        [Col]: { span: 6, _: { div: { class: 'p-3 border', _: 'Custom column padding' } } },
    }));
}

function VerticalGutters() {
    this.view(() => [
        { h3: { _: 'Vertical gutters' } },
        { p: { _: 'Set guttersY on Row to control the gap between wrapped lines. Vertical gaps appear only between lines.' } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: { [Row]: {
                        guttersY: 5,
                        class: 'border',
                        _: cells(4),
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function VerticalGutters() {
                    this.view(() => [
                        { [Container]: {
                            _: { [Row]: { guttersY: 5, _: [
                                { [Col]: { span: 6, _: { div: { class: 'p-3', _: 'Custom column padding' } } } },
                                { [Col]: { span: 6, _: { div: { class: 'p-3', _: 'Custom column padding' } } } },
                                { [Col]: { span: 6, _: { div: { class: 'p-3', _: 'Custom column padding' } } } },
                                { [Col]: { span: 6, _: { div: { class: 'p-3', _: 'Custom column padding' } } } },
                            ] } },
                        } },
                    ]);
                }

                export default com(VerticalGutters);
            `
        } },
    ]);
}

export default com(VerticalGutters);
