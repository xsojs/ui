import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Pagination} from "@xso/ui";
import {pageItem} from "../helpers";

function Disabled() {
    this.view(() => [
        { h3: { _: 'Disabled' } },
        { p: { _: 'Set disabled to true on Pagination.Item or Pagination.Link to make it appear unclickable. Disabled links receive aria-disabled="true" and tabindex="-1"; CSS pointer-events only handles pointer interaction, so use JavaScript if you need to fully disable navigation.' } },
        { [ExampleBlock]: {
            example: [
                { [Pagination]: { ariaLabel: 'Page navigation example', _: [
                    pageItem('Previous', { disabled: true }),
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

                function PaginationDisabledExample() {
                    this.view(() => [
                        { [Pagination]: { ariaLabel: 'Page navigation example', _: [
                            { [Item]: { disabled: true, _: { [Link]: {
                                active: false,
                                disabled: true,
                                _: 'Previous',
                            } } } },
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

                export default com(PaginationDisabledExample);
            `
        } },
        { p: { _: 'Use tag: "span" on Pagination.Link to render non-interactive items instead of anchors, removing click and keyboard focus behavior while keeping pagination styles.' } },
        { [ExampleBlock]: {
            example: [
                { [Pagination]: { ariaLabel: 'Page navigation example', _: [
                    pageItem('Previous', { disabled: true, tag: 'span' }),
                    pageItem('1'),
                    pageItem('2', { active: true, tag: 'span' }),
                    pageItem('3'),
                    pageItem('Next'),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Pagination} from "@xso/ui";

                const {Item, Link} = Pagination;

                function PaginationDisabledSpanExample() {
                    this.view(() => [
                        { [Pagination]: { ariaLabel: 'Page navigation example', _: [
                            { [Item]: { disabled: true, _: { [Link]: {
                                tag: 'span',
                                disabled: true,
                                _: 'Previous',
                            } } } },
                            { [Item]: { _: { [Link]: { _: '1' } } } },
                            { [Item]: { active: true, _: { [Link]: {
                                tag: 'span',
                                _: '2',
                            } } } },
                            { [Item]: { _: { [Link]: { _: '3' } } } },
                            { [Item]: { _: { [Link]: { _: 'Next' } } } },
                        ] } },
                    ]);
                }

                export default com(PaginationDisabledSpanExample);
            `
        } },
    ]);
}

export default com(Disabled);
