import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";

function InlineText() {
    this.view(() => [
        { h3: { _: 'Inline text elements' } },
        { p: { _: 'Use common inline HTML elements for semantic text styling such as highlighting, deletion, additions, and emphasis.' } },
        { [ExampleBlock]: {
            example: [
                { p: { _: ['You can use the mark tag to ', { mark: { _: 'highlight' } }, ' text.'] } },
                { p: { _: { del: { _: 'This line of text is meant to be treated as deleted text.' } } } },
                { p: { _: { s: { _: 'This line of text is meant to be treated as no longer accurate.' } } } },
                { p: { _: { ins: { _: 'This line of text is meant to be treated as an addition to the document.' } } } },
                { p: { _: { u: { _: 'This line of text will render as underlined.' } } } },
                { p: { _: { small: { _: 'This line of text is meant to be treated as fine print.' } } } },
                { p: { _: { strong: { _: 'This line rendered as bold text.' } } } },
                { p: { _: { em: { _: 'This line rendered as italicized text.' } } } },
            ],
            code: `
                import com from "@xso/com";

                function InlineTextExample() {
                    this.view(() => [
                        { p: { _: ['You can use the mark tag to ', { mark: { _: 'highlight' } }, ' text.'] } },
                        { p: { _: { del: { _: 'This line of text is meant to be treated as deleted text.' } } } },
                        { p: { _: { s: { _: 'This line of text is meant to be treated as no longer accurate.' } } } },
                        { p: { _: { ins: { _: 'This line of text is meant to be treated as an addition to the document.' } } } },
                        { p: { _: { u: { _: 'This line of text will render as underlined.' } } } },
                        { p: { _: { small: { _: 'This line of text is meant to be treated as fine print.' } } } },
                        { p: { _: { strong: { _: 'This line rendered as bold text.' } } } },
                        { p: { _: { em: { _: 'This line rendered as italicized text.' } } } },
                    ]);
                }

                export default com(InlineTextExample);
            `
        } },
        { p: { _: 'Use these elements for meaning: mark for highlighted reference text, small for fine print, s for text that is no longer accurate, and u for non-textual annotations.' } },
        { p: { _: 'For styling only, use .mark, .small, .text-decoration-underline, and .text-decoration-line-through instead.' } },
    ]);
}

export default com(InlineText);
