import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Blockquote} from "@xso/ui";

const source = [
    'Someone famous in ',
    { cite: { title: 'Source Title', _: 'Source Title' } },
];

function Blockquotes() {
    this.view(() => [
        { h3: { _: 'Blockquotes' } },
        { p: { _: 'Use Blockquote to quote content from another source. It renders a blockquote with the .blockquote class and is a flex container.' } },
        { [ExampleBlock]: {
            example: [
                { [Blockquote]: {
                    _: { p: { _: 'A well-known quote, contained in a blockquote element.' } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Blockquote} from "@xso/ui";

                function BlockquoteExample() {
                    this.view(() => [
                        { [Blockquote]: {
                            _: { p: { _: 'A well-known quote, contained in a blockquote element.' } },
                        } },
                    ]);
                }

                export default com(BlockquoteExample);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { [Blockquote]: {
                    _: [
                        { p: { _: 'A well-known quote, contained in a blockquote element.' } },
                        { p: { _: 'And the second part of the original quote—like another paragraph—would be placed here as well. This paragraph is a little longer to show how text would wrap within the blockquote styling.' } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Blockquote} from "@xso/ui";

                function BlockquoteExample() {
                    this.view(() => [
                        { [Blockquote]: {
                            _: [
                                { p: { _: 'A well-known quote, contained in a blockquote element.' } },
                                { p: { _: 'And the second part of the original quote...' } },
                            ],
                        } },
                    ]);
                }

                export default com(BlockquoteExample);
            `
        } },
        { h4: { _: 'Sources' } },
        { p: { _: 'Set footer to place attribution outside the blockquote in a figure with a .blockquote-footer figcaption. Wrap the source work in cite.' } },
        { [ExampleBlock]: {
            example: [
                { [Blockquote]: {
                    footer: source,
                    _: { p: { _: 'A well-known quote, contained in a blockquote element.' } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Blockquote} from "@xso/ui";

                function BlockquoteSourceExample() {
                    this.view(() => [
                        { [Blockquote]: {
                            footer: [
                                'Someone famous in ',
                                { cite: { title: 'Source Title', _: 'Source Title' } },
                            ],
                            _: { p: { _: 'A well-known quote, contained in a blockquote element.' } },
                        } },
                    ]);
                }

                export default com(BlockquoteSourceExample);
            `
        } },
        { h4: { _: 'Nested' } },
        { p: { _: 'Place another Blockquote inside the parent blockquote content.' } },
        { [ExampleBlock]: {
            example: [
                { [Blockquote]: {
                    _: [
                        { p: { _: 'A well-known quote, contained in a blockquote element.' } },
                        { [Blockquote]: {
                            _: { p: { _: 'A well-known quote, contained in a blockquote element.' } },
                        } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Blockquote} from "@xso/ui";

                function NestedBlockquoteExample() {
                    this.view(() => [
                        { [Blockquote]: {
                            _: [
                                { p: { _: 'A well-known quote, contained in a blockquote element.' } },
                                { [Blockquote]: {
                                    _: { p: { _: 'A well-known quote, contained in a blockquote element.' } },
                                } },
                            ],
                        } },
                    ]);
                }

                export default com(NestedBlockquoteExample);
            `
        } },
        { h4: { _: 'Alignment' } },
        { p: { _: 'Set align to center or end to change the alignment of a Blockquote.' } },
        { [ExampleBlock]: {
            example: [
                { [Blockquote]: {
                    align: 'center',
                    footer: source,
                    _: { p: { _: 'A well-known quote, contained in a blockquote element.' } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Blockquote} from "@xso/ui";

                function BlockquoteAlignmentExample() {
                    this.view(() => [
                        { [Blockquote]: {
                            align: 'center',
                            footer: [
                                'Someone famous in ',
                                { cite: { title: 'Source Title', _: 'Source Title' } },
                            ],
                            _: { p: { _: 'A well-known quote, contained in a blockquote element.' } },
                        } },
                    ]);
                }

                export default com(BlockquoteAlignmentExample);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { [Blockquote]: {
                    align: 'end',
                    footer: source,
                    _: { p: { _: 'A well-known quote, contained in a blockquote element.' } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Blockquote} from "@xso/ui";

                function BlockquoteAlignmentExample() {
                    this.view(() => [
                        { [Blockquote]: {
                            align: 'end',
                            footer: [
                                'Someone famous in ',
                                { cite: { title: 'Source Title', _: 'Source Title' } },
                            ],
                            _: { p: { _: 'A well-known quote, contained in a blockquote element.' } },
                        } },
                    ]);
                }

                export default com(BlockquoteAlignmentExample);
            `
        } },
    ]);
}

export default com(Blockquotes);
