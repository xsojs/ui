import com from '@xso/com';
import ExampleBlock from "../../../../../components/ExampleBlock/index.js";
import {Container, Row, Col} from "@xso/ui";

function columns(count) {
    return Array.from({ length: count }, () => ({
        [Col]: { class: 'border p-2', _: 'Column' },
    }));
}

function RowColumns() {
    this.view(() => [
        { h5: { _: 'Row columns' } },
        { p: { _: 'Set cols on Row to apply .row-cols-* to all child columns. Use a number, "auto", or a responsive object such as { default: 1, sm: 2, md: 4 }.' } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: { [Row]: { cols: 2, class: 'border', _: columns(4) } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function RowColumns() {
                    this.view(() => [
                        { [Container]: {
                            _: { [Row]: { cols: 2, _: [
                                { [Col]: { _: 'Column' } },
                                { [Col]: { _: 'Column' } },
                                { [Col]: { _: 'Column' } },
                                { [Col]: { _: 'Column' } },
                            ] } },
                        } },
                    ]);
                }

                export default com(RowColumns);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: { [Row]: { cols: 3, class: 'border', _: columns(4) } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function RowColumns() {
                    this.view(() => [
                        { [Container]: {
                            _: { [Row]: { cols: 3, _: [
                                { [Col]: { _: 'Column' } },
                                { [Col]: { _: 'Column' } },
                                { [Col]: { _: 'Column' } },
                                { [Col]: { _: 'Column' } },
                            ] } },
                        } },
                    ]);
                }

                export default com(RowColumns);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: { [Row]: { cols: 'auto', class: 'border', _: columns(4) } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function RowColumns() {
                    this.view(() => [
                        { [Container]: {
                            _: { [Row]: { cols: 'auto', _: [
                                { [Col]: { _: 'Column' } },
                                { [Col]: { _: 'Column' } },
                                { [Col]: { _: 'Column' } },
                                { [Col]: { _: 'Column' } },
                            ] } },
                        } },
                    ]);
                }

                export default com(RowColumns);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: { [Row]: { cols: 4, class: 'border', _: columns(4) } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function RowColumns() {
                    this.view(() => [
                        { [Container]: {
                            _: { [Row]: { cols: 4, _: [
                                { [Col]: { _: 'Column' } },
                                { [Col]: { _: 'Column' } },
                                { [Col]: { _: 'Column' } },
                                { [Col]: { _: 'Column' } },
                            ] } },
                        } },
                    ]);
                }

                export default com(RowColumns);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: { [Row]: { cols: 4, class: 'border', _: [
                        { [Col]: { class: 'border p-2', _: 'Column' } },
                        { [Col]: { class: 'border p-2', _: 'Column' } },
                        { [Col]: { span: 6, class: 'border p-2', _: 'Column' } },
                        { [Col]: { class: 'border p-2', _: 'Column' } },
                    ] } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function RowColumns() {
                    this.view(() => [
                        { [Container]: {
                            _: { [Row]: { cols: 4, _: [
                                { [Col]: { _: 'Column' } },
                                { [Col]: { _: 'Column' } },
                                { [Col]: { span: 6, _: 'Column' } },
                                { [Col]: { _: 'Column' } },
                            ] } },
                        } },
                    ]);
                }

                export default com(RowColumns);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: { [Row]: { cols: { default: 1, sm: 2, md: 4 }, class: 'border', _: columns(4) } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function RowColumns() {
                    this.view(() => [
                        { [Container]: {
                            _: { [Row]: { cols: { default: 1, sm: 2, md: 4 }, _: [
                                { [Col]: { _: 'Column' } },
                                { [Col]: { _: 'Column' } },
                                { [Col]: { _: 'Column' } },
                                { [Col]: { _: 'Column' } },
                            ] } },
                        } },
                    ]);
                }

                export default com(RowColumns);
            `
        } },
    ]);
}

export default com(RowColumns);
