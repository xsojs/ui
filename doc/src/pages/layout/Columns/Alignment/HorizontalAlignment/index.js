import com from '@xso/com';
import ExampleBlock from "../../../../../components/ExampleBlock/index.js";
import {Container, Row, Col} from "@xso/ui";

const justifyValues = ['start', 'center', 'end', 'around', 'between', 'evenly'];

function rows() {
    return justifyValues.map((justifyContent) => ({
        [Row]: {
            class: 'border',
            justifyContent,
            _: [
                { [Col]: { span: 4, class: 'border p-2', _: 'One of two columns' } },
                { [Col]: { span: 4, class: 'border p-2', _: 'One of two columns' } },
            ],
        },
    }));
}

function HorizontalAlignment() {
    this.view(() => [
        { h4: { _: 'Horizontal alignment' } },
        { p: { _: 'Set justifyContent on Row to align columns horizontally. Use start, center, end, around, between, evenly, or a responsive object such as { md: "center" }.' } },
        { [ExampleBlock]: {
            example: [
                { [Container]: { class: 'text-center', _: rows() } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function HorizontalAlignment() {
                    this.view(() => [
                        { [Container]: {
                            _: ['start', 'center', 'end', 'around', 'between', 'evenly'].map((justifyContent) => ({
                                [Row]: {
                                    justifyContent,
                                    _: [
                                        { [Col]: { span: 4, _: 'One of two columns' } },
                                        { [Col]: { span: 4, _: 'One of two columns' } },
                                    ],
                                },
                            })),
                        } },
                    ]);
                }

                export default com(HorizontalAlignment);
            `
        } },
    ]);
}

export default com(HorizontalAlignment);
