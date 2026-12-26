import com from '@xso/com';

function Info() {
    this.view(() => [
        { h3: { _: 'Column widths and offsets' } },
        { p: { _: 'Bootstrap 6 uses native CSS gap on rows, so column widths and offsets account for the horizontal gap. XSO updates the gutter variables through the gutters, guttersX, and guttersY props.' } },
        { p: { _: 'Use gutter props rather than generic gap utilities when you want column widths and offsets to account for the gap. For custom CSS, set --bs-gutter-x and --bs-gutter-y on the row.' } },
        { h3: { _: 'Change the gutters' } },
        { p: { _: 'Gutter classes use Bootstrap’s spacer scale. Pass a spacer value or a responsive object to the gutter props to change spacing at different breakpoints.' } },
    ]);
}

export default com(Info);
