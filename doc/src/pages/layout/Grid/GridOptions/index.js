import com from '@xso/com';

const options = [
    { breakpoint: 'xs', prop: 'xs or span', prefix: '.col-', container: 'None (auto)' },
    { breakpoint: 'sm', prop: 'sm', prefix: '.sm:col-', container: '540px' },
    { breakpoint: 'md', prop: 'md', prefix: '.md:col-', container: '720px' },
    { breakpoint: 'lg', prop: 'lg', prefix: '.lg:col-', container: '960px' },
    { breakpoint: 'xl', prop: 'xl', prefix: '.xl:col-', container: '1200px' },
    { breakpoint: '2xl', prop: '2xl', prefix: '.2xl:col-', container: '1440px' },
];

function GridOptions() {
    this.view(() => [
        { h3: { _: 'Grid options' } },
        { p: { _: 'Use the breakpoint props on Col, or use their names as keys in responsive objects passed to span, offset, order, cols, and gutter props.' } },
        { div: { class: 'table-responsive', _: { table: {
            class: 'table',
            _: [
                { thead: { _: { tr: { _: [
                    { th: { scope: 'col', _: 'Breakpoint' } },
                    { th: { scope: 'col', _: 'XSO prop' } },
                    { th: { scope: 'col', _: 'Class prefix' } },
                    { th: { scope: 'col', _: 'Container max-width' } },
                ] } } } },
                { tbody: { _: options.map(({ breakpoint, prop, prefix, container }) => ({
                    tr: { _: [
                        { th: { scope: 'row', _: breakpoint } },
                        { td: { _: { code: { _: prop } } } },
                        { td: { _: { code: { _: prefix } } } },
                        { td: { _: container } },
                    ] },
                })) } },
            ],
        } } } },
        { p: { _: 'The grid has twelve columns, nests easily, supports column ordering, and uses responsive gutters. Bootstrap’s default gutter width is 1.5rem.' } },
    ]);
}

export default com(GridOptions);
