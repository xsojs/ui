import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Container, Col} from "@xso/ui";

function StandaloneColumnClasses() {
    this.view(() => [
        { h3: { _: 'Standalone column classes' } },
        { p: { _: 'Col components can also be used outside a Row to give an element a specific width. Numbered span values keep their percentage widths outside a Row.' } },
        { [ExampleBlock]: {
            example: [
                { [Container]: { _: [
                    { [Col]: { span: 3, class: 'border p-3 mb-2', _: '.col-3: width of 25%' } },
                    { [Col]: { sm: 9, class: 'border p-3', _: '.sm:col-9: width of 75% above sm breakpoint' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Col} from "@xso/ui";

                function StandaloneColumns() {
                    this.view(() => [
                        { [Container]: { _: [
                            { [Col]: { span: 3, _: '.col-3: width of 25%' } },
                            { [Col]: { sm: 9, _: '.sm:col-9: width of 75% above sm breakpoint' } },
                        ] } },
                    ]);
                }

                export default com(StandaloneColumns);
            `
        } },
        { p: { _: 'Combine column classes with utilities to create responsive floated content. Wrap the content in .d-flow-root to clear the float.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flow-root', _: [
                    { div: {
                        class: 'md:col-6 md:float-end mb-3 md:ms-3 bg-2 border p-3',
                        _: 'Responsive floated image',
                    } },
                    { p: { _: 'A paragraph of placeholder text. This example shows the use of the d-flow-root utility while paragraphs wrap around the floated column.' } },
                    { p: { _: 'As the paragraphs grow, they gracefully wrap around the floated content. Resize the viewport to see the column width and float change at the md breakpoint.' } },
                    { p: { _: 'Continue adding content to see how the paragraphs flow around the floated element.' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                function FloatedColumns() {
                    this.view(() => [
                        { div: { class: 'd-flow-root', _: [
                            { div: {
                                class: 'md:col-6 md:float-end mb-3 md:ms-3',
                                _: 'Responsive floated image',
                            } },
                            { p: { _: 'A paragraph of placeholder text.' } },
                            { p: { _: 'The paragraphs wrap around the floated content.' } },
                        ] } },
                    ]);
                }

                export default com(FloatedColumns);
            `
        } },
    ]);
}

export default com(StandaloneColumnClasses);
