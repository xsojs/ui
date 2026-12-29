import com from '@xso/com';

function HowItWorks() {
    this.view(() => [
        { h3: { _: 'How it works' } },
        { p: { _: 'Pagination renders a nav landmark with an aria-label wrapping a ul.pagination list. Use Pagination.Item for each li.page-item and Pagination.Link for each a.page-link.' } },
        { ul: { _: [
            { li: { _: 'Set ariaLabel on Pagination to describe the navigation purpose, such as "Search results pages".' } },
            { li: { _: 'Set active to mark the current page item. Pagination.Link adds aria-current="page" when active. Set ariaCurrent to override it.' } },
            { li: { _: 'Set disabled to style an item or link as disabled. Disabled links receive aria-disabled="true" and tabindex="-1".' } },
            { li: { _: 'Use tag: "span" on Pagination.Link for non-interactive items such as a disabled previous link or a span current page.' } },
            { li: { _: 'Set size to sm or lg for smaller or larger pagination. Set theme to apply a contextual color across the whole component.' } },
            { li: { _: 'Use class with flex utilities such as justify-content-center or justify-content-end to align pagination.' } },
            { li: { _: 'Pagination is CSS-only and requires no JavaScript plugin.' } },
        ] } },
    ]);
}

export default com(HowItWorks);
