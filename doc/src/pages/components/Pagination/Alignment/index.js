import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Pagination} from "@xso/ui";
import {pageItem} from "../helpers";

function alignmentPagination(className) {
    return { [Pagination]: {
        class: className,
        ariaLabel: 'Page navigation example',
        _: [
            pageItem('Previous', { disabled: true }),
            pageItem('1'),
            pageItem('2'),
            pageItem('3'),
            pageItem('Next'),
        ],
    } };
}

function Alignment() {
    this.view(() => [
        { h3: { _: 'Alignment' } },
        { p: { _: 'Use flexbox utilities through the class prop to align pagination. For example, set class to justify-content-center to center it or justify-content-end to align it to the end.' } },
        { h4: { _: 'Centered' } },
        { [ExampleBlock]: {
            example: [
                alignmentPagination('justify-content-center'),
            ],
            code: `
                import com from "@xso/com";

                import {Pagination} from "@xso/ui";

                const {Item, Link} = Pagination;

                function PaginationCenterExample() {
                    this.view(() => [
                        { [Pagination]: { class: 'justify-content-center', ariaLabel: 'Page navigation example', _: [
                            { [Item]: { disabled: true, _: { [Link]: { disabled: true, _: 'Previous' } } } },
                            { [Item]: { _: { [Link]: { _: '1' } } } },
                            { [Item]: { _: { [Link]: { _: '2' } } } },
                            { [Item]: { _: { [Link]: { _: '3' } } } },
                            { [Item]: { _: { [Link]: { _: 'Next' } } } },
                        ] } },
                    ]);
                }

                export default com(PaginationCenterExample);
            `
        } },
        { h4: { _: 'End aligned' } },
        { [ExampleBlock]: {
            example: [
                alignmentPagination('justify-content-end'),
            ],
            code: `
                import com from "@xso/com";

                import {Pagination} from "@xso/ui";

                const {Item, Link} = Pagination;

                function PaginationEndExample() {
                    this.view(() => [
                        { [Pagination]: { class: 'justify-content-end', ariaLabel: 'Page navigation example', _: [
                            { [Item]: { disabled: true, _: { [Link]: { disabled: true, _: 'Previous' } } } },
                            { [Item]: { _: { [Link]: { _: '1' } } } },
                            { [Item]: { _: { [Link]: { _: '2' } } } },
                            { [Item]: { _: { [Link]: { _: '3' } } } },
                            { [Item]: { _: { [Link]: { _: 'Next' } } } },
                        ] } },
                    ]);
                }

                export default com(PaginationEndExample);
            `
        } },
    ]);
}

export default com(Alignment);
