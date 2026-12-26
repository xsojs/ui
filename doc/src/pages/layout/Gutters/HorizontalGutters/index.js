import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Container, Row, Col} from "@xso/ui";

function HorizontalGutters() {
    this.view(() => [
        { h3: { _: 'Horizontal gutters' } },
        { p: { _: 'Set guttersX on Row to control horizontal spacing between columns. Add padding inside columns when the content needs inner spacing.' } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: { [Row]: {
                        guttersX: 5,
                        class: 'border',
                        _: [
                            { [Col]: { _: { div: { class: 'p-3 border', _: 'Custom column padding' } } } },
                            { [Col]: { _: { div: { class: 'p-3 border', _: 'Custom column padding' } } } },
                        ],
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function HorizontalGutters() {
                    this.view(() => [
                        { [Container]: {
                            _: { [Row]: { guttersX: 5, _: [
                                { [Col]: { _: { div: { class: 'p-3', _: 'Custom column padding' } } } },
                                { [Col]: { _: { div: { class: 'p-3', _: 'Custom column padding' } } } },
                            ] } },
                        } },
                    ]);
                }

                export default com(HorizontalGutters);
            `
        } },
    ]);
}

export default com(HorizontalGutters);
