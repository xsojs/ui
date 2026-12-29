import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Pagination} from "@xso/ui";
import {pageItem} from "../helpers";

function pagination(size = null) {
    return { [Pagination]: {
        size,
        ariaLabel: 'Page navigation example',
        _: [
            pageItem('1', { active: true }),
            pageItem('2'),
            pageItem('3'),
        ],
    } };
}

function Sizing() {
    this.view(() => [
        { h3: { _: 'Sizing' } },
        { p: { _: 'Set size to lg or sm to render larger or smaller pagination. The default size uses the standard pagination styles.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'vstack gap-3', _: [
                    pagination('lg'),
                    pagination(),
                    pagination('sm'),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Pagination} from "@xso/ui";

                const {Item, Link} = Pagination;

                function PaginationSizingExample() {
                    this.view(() => [
                        { [Pagination]: { size: 'lg', ariaLabel: 'Page navigation example', _: [
                            { [Item]: { active: true, _: { [Link]: { active: true, ariaCurrent: 'page', _: '1' } } } },
                            { [Item]: { _: { [Link]: { _: '2' } } } },
                            { [Item]: { _: { [Link]: { _: '3' } } } },
                        ] } },
                        { [Pagination]: { ariaLabel: 'Page navigation example', _: [
                            { [Item]: { active: true, _: { [Link]: { active: true, ariaCurrent: 'page', _: '1' } } } },
                            { [Item]: { _: { [Link]: { _: '2' } } } },
                            { [Item]: { _: { [Link]: { _: '3' } } } },
                        ] } },
                        { [Pagination]: { size: 'sm', ariaLabel: 'Page navigation example', _: [
                            { [Item]: { active: true, _: { [Link]: { active: true, ariaCurrent: 'page', _: '1' } } } },
                            { [Item]: { _: { [Link]: { _: '2' } } } },
                            { [Item]: { _: { [Link]: { _: '3' } } } },
                        ] } },
                    ]);
                }

                export default com(PaginationSizingExample);
            `
        } },
    ]);
}

export default com(Sizing);
