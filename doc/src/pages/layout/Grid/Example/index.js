import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Container, Row, Col} from "@xso/ui";

function Example() {
    this.view(() => [
        { h3: { _: 'Example' } },
        { p: { _: 'Place Row inside Container and add Col components for each column. Col components without sizing props share the available width equally.' } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: { [Row]: {
                        class: 'border',
                        _: [
                            { [Col]: { class: 'border p-2', _: 'Column' } },
                            { [Col]: { class: 'border p-2', _: 'Column' } },
                            { [Col]: { class: 'border p-2', _: 'Column' } },
                        ],
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function GridExample() {
                    this.view(() => [
                        { [Container]: {
                            _: { [Row]: {
                                _: [
                                    { [Col]: { _: 'Column' } },
                                    { [Col]: { _: 'Column' } },
                                    { [Col]: { _: 'Column' } },
                                ],
                            } },
                        } },
                    ]);
                }

                export default com(GridExample);
            `
        } },
        { p: { _: 'This creates three equal-width columns at every breakpoint. Wrap the Row in Container to center and horizontally pad the grid.' } },
    ]);
}

export default com(Example);
