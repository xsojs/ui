import com from '@xso/com';
import ExampleBlock from "../../../../../components/ExampleBlock/index.js";
import {Container, Row, Col} from "@xso/ui";

function columns() {
    return [1, 2, 3].map(() => ({
        [Col]: { class: 'border p-2', _: 'One of three columns' },
    }));
}

function VerticalAlignment() {
    this.view(() => [
        { h4: { _: 'Vertical alignment' } },
        { p: { _: 'Set alignItems on Row to align all columns together, or set alignSelf on individual Col components. Both props accept values such as start, center, end, or a responsive object.' } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: { [Row]: {
                        class: 'border',
                        style: { minHeight: '10rem' },
                        alignItems: 'start',
                        _: columns(),
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function VerticalAlignment() {
                    this.view(() => [
                        { [Container]: {
                            _: { [Row]: {
                                alignItems: 'start',
                                _: [
                                    { [Col]: { _: 'One of three columns' } },
                                    { [Col]: { _: 'One of three columns' } },
                                    { [Col]: { _: 'One of three columns' } },
                                ],
                            } },
                        } },
                    ]);
                }

                export default com(VerticalAlignment);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: { [Row]: {
                        class: 'border',
                        style: { minHeight: '10rem' },
                        alignItems: 'center',
                        _: columns(),
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function VerticalAlignment() {
                    this.view(() => [
                        { [Container]: {
                            _: { [Row]: {
                                alignItems: 'center',
                                _: [
                                    { [Col]: { _: 'One of three columns' } },
                                    { [Col]: { _: 'One of three columns' } },
                                    { [Col]: { _: 'One of three columns' } },
                                ],
                            } },
                        } },
                    ]);
                }

                export default com(VerticalAlignment);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: { [Row]: {
                        class: 'border',
                        style: { minHeight: '10rem' },
                        alignItems: 'end',
                        _: columns(),
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function VerticalAlignment() {
                    this.view(() => [
                        { [Container]: {
                            _: { [Row]: {
                                alignItems: 'end',
                                _: [
                                    { [Col]: { _: 'One of three columns' } },
                                    { [Col]: { _: 'One of three columns' } },
                                    { [Col]: { _: 'One of three columns' } },
                                ],
                            } },
                        } },
                    ]);
                }

                export default com(VerticalAlignment);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: { [Row]: {
                        class: 'border',
                        style: { minHeight: '10rem' },
                        _: [
                            { [Col]: { alignSelf: 'start', class: 'border p-2', _: 'One of three columns' } },
                            { [Col]: { alignSelf: 'center', class: 'border p-2', _: 'One of three columns' } },
                            { [Col]: { alignSelf: 'end', class: 'border p-2', _: 'One of three columns' } },
                        ],
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function VerticalAlignment() {
                    this.view(() => [
                        { [Container]: {
                            _: { [Row]: {
                                _: [
                                    { [Col]: { alignSelf: 'start', _: 'One of three columns' } },
                                    { [Col]: { alignSelf: 'center', _: 'One of three columns' } },
                                    { [Col]: { alignSelf: 'end', _: 'One of three columns' } },
                                ],
                            } },
                        } },
                    ]);
                }

                export default com(VerticalAlignment);
            `
        } },
    ]);
}

export default com(VerticalAlignment);
