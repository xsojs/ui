import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Container, Row, Col} from "@xso/ui";

function cells(count) {
    return Array.from({ length: count }, () => ({
        [Col]: { span: 6, _: { div: { class: 'p-3 border', _: 'Custom column padding' } } },
    }));
}

function HorizontalVerticalGutters() {
    this.view(() => [
        { h3: { _: 'Horizontal & vertical gutters' } },
        { p: { _: 'Set gutters on Row to control horizontal and vertical gaps together.' } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: { [Row]: {
                        gutters: 2,
                        class: 'border',
                        _: cells(4),
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function HorizontalVerticalGutters() {
                    this.view(() => [
                        { [Container]: {
                            _: { [Row]: { gutters: 2, _: [
                                { [Col]: { span: 6, _: { div: { class: 'p-3', _: 'Custom column padding' } } } },
                                { [Col]: { span: 6, _: { div: { class: 'p-3', _: 'Custom column padding' } } } },
                                { [Col]: { span: 6, _: { div: { class: 'p-3', _: 'Custom column padding' } } } },
                                { [Col]: { span: 6, _: { div: { class: 'p-3', _: 'Custom column padding' } } } },
                            ] } },
                        } },
                    ]);
                }

                export default com(HorizontalVerticalGutters);
            `
        } },
    ]);
}

export default com(HorizontalVerticalGutters);
