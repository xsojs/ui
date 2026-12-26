import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {List} from "@xso/ui";

function Lists() {
    this.view(() => [
        { h3: { _: 'Lists' } },
        { h4: { _: 'Unstyled' } },
        { p: { _: 'Use List with unstyled to remove bullets and the left margin from immediate child items. Apply unstyled to nested lists as well.' } },
        { [ExampleBlock]: {
            example: [
                { [List]: {
                    unstyled: true,
                    _: [
                        { [List.Item]: { _: 'This is a list.' } },
                        { [List.Item]: { _: 'It appears completely unstyled.' } },
                        { [List.Item]: { _: 'Structurally, it’s still a list.' } },
                        { [List.Item]: { _: 'However, this style only applies to immediate child elements.' } },
                        { [List.Item]: { _: [
                            'Nested lists:',
                            { [List]: { _: [
                                { [List.Item]: { _: 'are unaffected by this style' } },
                                { [List.Item]: { _: 'will still show a bullet' } },
                                { [List.Item]: { _: 'and have appropriate left margin' } },
                            ] } },
                        ] } },
                        { [List.Item]: { _: 'This may still come in handy in some situations.' } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {List} from "@xso/ui";

                function ListExample() {
                    this.view(() => [
                        { [List]: {
                            unstyled: true,
                            _: [
                                { [List.Item]: { _: 'This is a list.' } },
                                { [List.Item]: { _: 'It appears completely unstyled.' } },
                                { [List.Item]: { _: 'Structurally, it’s still a list.' } },
                                { [List.Item]: { _: 'However, this style only applies to immediate child elements.' } },
                                { [List.Item]: { _: [
                                    'Nested lists:',
                                    { [List]: { _: [
                                        { [List.Item]: { _: 'are unaffected by this style' } },
                                        { [List.Item]: { _: 'will still show a bullet' } },
                                        { [List.Item]: { _: 'and have appropriate left margin' } },
                                    ] } },
                                ] } },
                                { [List.Item]: { _: 'This may still come in handy in some situations.' } },
                            ],
                        } },
                    ]);
                }

                export default com(ListExample);
            `
        } },
        { h4: { _: 'Inline' } },
        { p: { _: 'Set inline to true to render list items inline with light spacing.' } },
        { [ExampleBlock]: {
            example: [
                { [List]: {
                    inline: true,
                    _: [
                        { [List.Item]: { _: 'This is a list item.' } },
                        { [List.Item]: { _: 'And another one.' } },
                        { [List.Item]: { _: 'But they’re displayed inline.' } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {List} from "@xso/ui";

                function ListExample() {
                    this.view(() => [
                        { [List]: {
                            inline: true,
                            _: [
                                { [List.Item]: { _: 'This is a list item.' } },
                                { [List.Item]: { _: 'And another one.' } },
                                { [List.Item]: { _: 'But they’re displayed inline.' } },
                            ],
                        } },
                    ]);
                }

                export default com(ListExample);
            `
        } },
        { h4: { _: 'Description list alignment' } },
        { p: { _: 'Use grid classes such as sm:col-3 and sm:col-9 on dt and dd to align terms and descriptions horizontally. Add .text-truncate to truncate longer terms.' } },
        { [ExampleBlock]: {
            example: [
                { dl: {
                    class: 'row',
                    _: [
                        { dt: { class: 'sm:col-3', _: 'Description lists' } },
                        { dd: { class: 'sm:col-9', _: 'A description list is perfect for defining terms.' } },
                        { dt: { class: 'sm:col-3', _: 'Term' } },
                        { dd: { class: 'sm:col-9', _: [
                            { p: { _: 'Definition for the term.' } },
                            { p: { _: 'And some more placeholder definition text.' } },
                        ] } },
                        { dt: { class: 'sm:col-3', _: 'Another term' } },
                        { dd: { class: 'sm:col-9', _: 'This definition is short, so no extra paragraphs or anything.' } },
                        { dt: { class: 'sm:col-3 text-truncate', _: 'Truncated term is truncated' } },
                        { dd: { class: 'sm:col-9', _: 'This can be useful when space is tight. Adds an ellipsis at the end.' } },
                        { dt: { class: 'sm:col-3', _: 'Nesting' } },
                        { dd: { class: 'sm:col-9', _: { dl: { class: 'row', _: [
                            { dt: { class: 'sm:col-4', _: 'Nested definition list' } },
                            { dd: { class: 'sm:col-8', _: 'I heard you like definition lists. Let me put a definition list inside your definition list.' } },
                        ] } } } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                function DescriptionListExample() {
                    this.view(() => [
                        { dl: {
                            class: 'row',
                            _: [
                                { dt: { class: 'sm:col-3', _: 'Description lists' } },
                                { dd: { class: 'sm:col-9', _: 'A description list is perfect for defining terms.' } },
                                { dt: { class: 'sm:col-3', _: 'Term' } },
                                { dd: { class: 'sm:col-9', _: [
                                    { p: { _: 'Definition for the term.' } },
                                    { p: { _: 'And some more placeholder definition text.' } },
                                ] } },
                                { dt: { class: 'sm:col-3', _: 'Another term' } },
                                { dd: { class: 'sm:col-9', _: 'This definition is short, so no extra paragraphs or anything.' } },
                                { dt: { class: 'sm:col-3 text-truncate', _: 'Truncated term is truncated' } },
                                { dd: { class: 'sm:col-9', _: 'This can be useful when space is tight. Adds an ellipsis at the end.' } },
                                { dt: { class: 'sm:col-3', _: 'Nesting' } },
                                { dd: { class: 'sm:col-9', _: { dl: { class: 'row', _: [
                                    { dt: { class: 'sm:col-4', _: 'Nested definition list' } },
                                    { dd: { class: 'sm:col-8', _: 'I heard you like definition lists...' } },
                                ] } } } },
                            ],
                        } },
                    ]);
                }

                export default com(DescriptionListExample);
            `
        } },
    ]);
}

export default com(Lists);
