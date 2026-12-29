import com from '@xso/com';

function Accessibility() {
    this.view(() => [
        { h3: { _: 'Accessibility' } },
        { p: { _: 'Pagination uses semantic list markup inside a navigation landmark so assistive technologies can announce the number of available page links and their purpose.' } },
        { ul: { _: [
            { li: { _: 'Pagination renders a nav element with aria-label. Set ariaLabel to a descriptive value such as "Search results pages" when there is more than one navigation section.' } },
            { li: { _: 'Mark the current page with active on Pagination.Item. Pagination.Link adds aria-current="page" for interactive links; set ariaCurrent to override or omit it for non-interactive elements.' } },
            { li: { _: 'Use tag: "span" on Pagination.Link for non-interactive current or disabled items so they are not focusable or clickable.' } },
            { li: { _: 'Disabled links receive aria-disabled="true" and tabindex="-1". CSS pointer-events does not fully disable keyboard interaction, so add JavaScript when navigation must be fully blocked.' } },
            { li: { _: 'Icon-only links need an ariaLabel such as "Previous" or "Next". Icon is hidden from assistive technology by default.' } },
        ] } },
    ]);
}

export default com(Accessibility);
