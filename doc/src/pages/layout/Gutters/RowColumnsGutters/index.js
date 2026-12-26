import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Container, Row, Col} from "@xso/ui";

function cells(count) {
    return Array.from({ length: count }, () => ({
        [Col]: { _: { div: { class: 'p-3 border', _: 'Row column' } } },
    }));
}

function RowColumnsGutters() {
    this.view(() => [
        { h3: { _: 'Row columns gutters' } },
        { p: { _: 'Combine cols and gutter props on Row. Both accept responsive objects, so row columns and spacing can change by breakpoint.' } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: { [Row]: {
                        cols: { default: 2, lg: 5 },
                        gutters: { default: 2, lg: 3 },
                        class: 'border',
                        _: cells(10),
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function RowColumnsGutters() {
                    this.view(() => [
                        { [Container]: {
                            _: { [Row]: {
                                cols: { default: 2, lg: 5 },
                                gutters: { default: 2, lg: 3 },
                                _: [
                                    { [Col]: { _: { div: { class: 'p-3', _: 'Row column' } } } },
                                    { [Col]: { _: { div: { class: 'p-3', _: 'Row column' } } } },
                                    { [Col]: { _: { div: { class: 'p-3', _: 'Row column' } } } },
                                    { [Col]: { _: { div: { class: 'p-3', _: 'Row column' } } } },
                                    { [Col]: { _: { div: { class: 'p-3', _: 'Row column' } } } },
                                ],
                            } },
                        } },
                    ]);
                }

                export default com(RowColumnsGutters);
            `
        } },
    ]);
}

export default com(RowColumnsGutters);
