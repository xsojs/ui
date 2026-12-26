import com from '@xso/com';

function HowItWorks() {
    this.view(() => [
        { h3: { _: 'How it works' } },
        { p: { _: 'The grid is built from three components. Container wraps and pads the layout, Row groups columns, and Col defines column behavior.' } },
        { ul: { _: [
            { li: { _: 'Use the sm, md, lg, xl, and 2xl props on Col for responsive widths. xs, span, or no width props apply to all breakpoints.' } },
            { li: { _: 'Rows use native CSS gap for gutters. Set gutters, guttersX, or guttersY on Row to adjust spacing.' } },
            { li: { _: 'Columns have a twelve-column grid. Use span for a base width, responsive props for breakpoint widths, and offset for spacing.' } },
            { li: { _: 'Set cols on Row to apply .row-cols-* widths to all child columns at once.' } },
            { li: { _: 'Use order, alignSelf, and margin utilities such as marginLeftAuto and marginRightAuto for finer control.' } },
        ] } },
        { p: { _: 'Breakpoints are mobile-first: a prop such as md applies at md and all larger breakpoints.' } },
    ]);
}

export default com(HowItWorks);
