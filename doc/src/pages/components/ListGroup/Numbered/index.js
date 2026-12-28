import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Badge, ListGroup} from "@xso/ui";
import {items} from "../helpers";

function numberItem(label) {
    return { [ListGroup.Item]: {
        class: 'd-flex justify-content-between align-items-start',
        _: [
            { div: { class: 'ms-2 me-auto', _: [
                { div: { class: 'fw-bold', _: 'Subheading' } },
                label,
            ] } },
            { [Badge]: { theme: 'primary', _: '14' } },
        ],
    } };
}

function Numbered() {
    this.view(() => [
        { h3: { _: 'Numbered' } },
        { p: { _: 'Set numbered to true to add list-group-numbered and generate numbers with CSS. ListGroup renders an ol element automatically when numbered is true; set tag to override it.' } },
        { [ExampleBlock]: {
            example: [
                { [ListGroup]: { numbered: true, _: items(['A list item', 'A list item', 'A list item']) } },
            ],
            code: `
                import com from "@xso/com";

                import {ListGroup} from "@xso/ui";

                function NumberedListGroupExample() {
                    this.view(() => [
                        { [ListGroup]: { numbered: true, _: [
                            { [ListGroup.Item]: { _: 'A list item' } },
                            { [ListGroup.Item]: { _: 'A list item' } },
                            { [ListGroup.Item]: { _: 'A list item' } },
                        ] } },
                    ]);
                }

                export default com(NumberedListGroupExample);
            `
        } },
        { h4: { _: 'Custom content' } },
        { p: { _: 'Numbered list groups work with custom content and flex utilities inside each item.' } },
        { [ExampleBlock]: {
            example: [
                { [ListGroup]: { numbered: true, _: [
                    numberItem('Content for list item'),
                    numberItem('Content for list item'),
                    numberItem('Content for list item'),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Badge, ListGroup} from "@xso/ui";

                function NumberedContentListGroupExample() {
                    this.view(() => [
                        { [ListGroup]: { numbered: true, _: [
                            { [ListGroup.Item]: {
                                class: 'd-flex justify-content-between align-items-start',
                                _: [
                                    { div: { class: 'ms-2 me-auto', _: [
                                        { div: { class: 'fw-bold', _: 'Subheading' } },
                                        'Content for list item',
                                    ] } },
                                    { [Badge]: { theme: 'primary', _: '14' } },
                                ],
                            } },
                        ] } },
                    ]);
                }

                export default com(NumberedContentListGroupExample);
            `
        } },
    ]);
}

export default com(Numbered);
