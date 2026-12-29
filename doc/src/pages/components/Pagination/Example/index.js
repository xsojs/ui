import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Pagination} from "@xso/ui";
import {pageItem} from "../helpers";

function Example() {
    this.view(() => [
        { h3: { _: 'Overview' } },
        { p: { _: 'Use connected page links inside a nav landmark for pagination. The nav element provides an accessible landmark, and the list structure lets screen readers announce the number of available links.' } },
        { [ExampleBlock]: {
            example: [
                { [Pagination]: { ariaLabel: 'Page navigation example', _: [
                    pageItem('Previous'),
                    pageItem('1'),
                    pageItem('2'),
                    pageItem('3'),
                    pageItem('Next'),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Pagination} from "@xso/ui";

                const {Item, Link} = Pagination;

                function PaginationExample() {
                    this.view(() => [
                        { [Pagination]: { ariaLabel: 'Page navigation example', _: [
                            { [Item]: { _: { [Link]: { _: 'Previous' } } } },
                            { [Item]: { _: { [Link]: { _: '1' } } } },
                            { [Item]: { _: { [Link]: { _: '2' } } } },
                            { [Item]: { _: { [Link]: { _: '3' } } } },
                            { [Item]: { _: { [Link]: { _: 'Next' } } } },
                        ] } },
                    ]);
                }

                export default com(PaginationExample);
            `
        } },
    ]);
}

export default com(Example);
