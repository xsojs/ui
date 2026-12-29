import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Pagination} from "@xso/ui";
import {pageItem} from "../helpers";

function Active() {
    this.view(() => [
        { h3: { _: 'Active' } },
        { p: { _: 'Set active to true on the current Pagination.Item. Pagination.Link receives the active class and aria-current="page" for assistive technologies.' } },
        { [ExampleBlock]: {
            example: [
                { [Pagination]: { ariaLabel: 'Page navigation example', _: [
                    pageItem('Previous'),
                    pageItem('1'),
                    pageItem('2', { active: true }),
                    pageItem('3'),
                    pageItem('Next'),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Pagination} from "@xso/ui";

                const {Item, Link} = Pagination;

                function PaginationActiveExample() {
                    this.view(() => [
                        { [Pagination]: { ariaLabel: 'Page navigation example', _: [
                            { [Item]: { _: { [Link]: { _: 'Previous' } } } },
                            { [Item]: { _: { [Link]: { _: '1' } } } },
                            { [Item]: { active: true, _: { [Link]: {
                                active: true,
                                ariaCurrent: 'page',
                                _: '2',
                            } } } },
                            { [Item]: { _: { [Link]: { _: '3' } } } },
                            { [Item]: { _: { [Link]: { _: 'Next' } } } },
                        ] } },
                    ]);
                }

                export default com(PaginationActiveExample);
            `
        } },
    ]);
}

export default com(Active);
