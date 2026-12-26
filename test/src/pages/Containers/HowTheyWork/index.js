import com from '@xso/com';

const breakpoints = [
    { name: 'Extra small', width: '<576px' },
    { name: 'Small', width: '≥576px' },
    { name: 'Medium', width: '≥768px' },
    { name: 'Large', width: '≥1024px' },
    { name: 'X-Large', width: '≥1280px' },
    { name: '2X-Large', width: '≥1536px' },
];

const widths = [
    { cls: '.container', values: ['100%', '540px', '720px', '960px', '1200px', '1440px'] },
    { cls: '.sm:container', values: ['100%', '540px', '720px', '960px', '1200px', '1440px'] },
    { cls: '.md:container', values: ['100%', '100%', '720px', '960px', '1200px', '1440px'] },
    { cls: '.lg:container', values: ['100%', '100%', '100%', '960px', '1200px', '1440px'] },
    { cls: '.xl:container', values: ['100%', '100%', '100%', '100%', '1200px', '1440px'] },
    { cls: '.2xl:container', values: ['100%', '100%', '100%', '100%', '100%', '1440px'] },
    { cls: '.container-fluid', values: ['100%', '100%', '100%', '100%', '100%', '100%'] },
];

function HowTheyWork() {
    this.view(() => [
        { h3: { _: 'How they work' } },
        { p: { _: 'Container is the outer layout wrapper. Use it to center and horizontally pad content inside a viewport. The default prop configuration renders .container; span renders responsive containers; fluid renders .container-fluid.' } },
        { ul: { _: [
            { li: { _: 'Container renders .container with a max-width for each breakpoint.' } },
            { li: { _: 'Set span to a breakpoint such as "md", or use span: { md: true }, to render .md:container.' } },
            { li: { _: 'Set span: { sm: true, lg: true } to render more than one responsive container class.' } },
            { li: { _: 'Set fluid to true to render .container-fluid, which is full width at every breakpoint.' } },
        ] } },
        { p: { _: 'The max-width of each container changes by breakpoint:' } },
        { div: { class: 'table-responsive', _: { table: {
            class: 'table',
            _: [
                { thead: { _: { tr: { _: [
                    { th: { scope: 'col', _: '' } },
                    ...breakpoints.map(({ name, width }) => ({
                        th: { scope: 'col', _: [
                            name,
                            { div: { class: 'fw-normal', _: width } },
                        ] },
                    })),
                ] } } } },
                { tbody: { _: widths.map(({ cls, values }) => ({
                    tr: { _: [
                        { td: { _: { code: { _: cls } } } },
                        ...values.map((value) => ({ td: { _: value } })),
                    ] },
                })) } },
            ],
        } } } },
    ]);
}

export default com(HowTheyWork);
