import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Icon, Pagination} from "@xso/ui";
import {pageItem} from "../helpers";

function Icons() {
    this.view(() => [
        { h3: { _: 'Working with icons' } },
        { p: { _: 'Use Icon or another visual indicator in place of text for previous and next links. Give the link an ariaLabel so its purpose is clear to screen readers; Icon is hidden from assistive technology by default.' } },
        { [ExampleBlock]: {
            example: [
                { [Pagination]: { ariaLabel: 'Page navigation example', _: [
                    pageItem({ [Icon]: { key: 'chevron-left' } }, { ariaLabel: 'Previous' }),
                    pageItem('1'),
                    pageItem('2'),
                    pageItem('3'),
                    pageItem({ [Icon]: { key: 'chevron-right' } }, { ariaLabel: 'Next' }),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Icon, Pagination} from "@xso/ui";

                const {Item, Link} = Pagination;

                function PaginationIconsExample() {
                    this.view(() => [
                        { [Pagination]: { ariaLabel: 'Page navigation example', _: [
                            { [Item]: { _: { [Link]: {
                                ariaLabel: 'Previous',
                                _: { [Icon]: { key: 'chevron-left' } },
                            } } } },
                            { [Item]: { _: { [Link]: { _: '1' } } } },
                            { [Item]: { _: { [Link]: { _: '2' } } } },
                            { [Item]: { _: { [Link]: { _: '3' } } } },
                            { [Item]: { _: { [Link]: {
                                ariaLabel: 'Next',
                                _: { [Icon]: { key: 'chevron-right' } },
                            } } } },
                        ] } },
                    ]);
                }

                export default com(PaginationIconsExample);
            `
        } },
    ]);
}

export default com(Icons);
