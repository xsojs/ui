import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Pagination} from "@xso/ui";
import {pageItem, themeColors} from "../helpers";

function variantPagination(theme) {
    return { [Pagination]: {
        theme,
        ariaLabel: 'Page navigation example',
        _: [
            pageItem('Previous'),
            pageItem('1'),
            pageItem('2', { active: true }),
            pageItem('3'),
            pageItem('Next'),
        ],
    } };
}

function Variants() {
    this.view(() => [
        { h3: { _: 'Variants' } },
        { p: { _: 'Set theme on Pagination to apply a semantic theme color across the component, including hover, focus, and active states.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'vstack gap-3', _: themeColors.map(({ theme }) => variantPagination(theme)) } },
            ],
            code: `
                import com from "@xso/com";

                import {Pagination} from "@xso/ui";

                const {Item, Link} = Pagination;

                function PaginationVariantsExample() {
                    this.view(() => [
                        { [Pagination]: { theme: 'primary', ariaLabel: 'Page navigation example', _: [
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
                        // Use theme: 'accent', 'success', 'danger', 'warning', 'info', 'inverse', or 'secondary'.
                    ]);
                }

                export default com(PaginationVariantsExample);
            `
        } },
    ]);
}

export default com(Variants);
