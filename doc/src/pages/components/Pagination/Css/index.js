import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'Pagination styles use CSS variables for layout, spacing, typography, colors, borders, and interaction states. Override them through the style prop or custom CSS.' } },
        { ul: { _: [
            { li: { _: 'Layout and typography: --bs-pagination-min-height, --bs-pagination-padding-x, --bs-pagination-padding-y, --bs-pagination-font-size, --bs-pagination-border-width, and --bs-pagination-border-radius.' } },
            { li: { _: 'Colors and borders: --bs-pagination-color, --bs-pagination-bg, and --bs-pagination-border-color.' } },
            { li: { _: 'Hover state: --bs-pagination-hover-color, --bs-pagination-hover-bg, and --bs-pagination-hover-border-color.' } },
            { li: { _: 'Active state: --bs-pagination-active-color, --bs-pagination-active-bg, and --bs-pagination-active-border-color.' } },
            { li: { _: 'Disabled state: --bs-pagination-disabled-color, --bs-pagination-disabled-bg, and --bs-pagination-disabled-border-color.' } },
        ] } },
        { h4: { _: 'Modifiers' } },
        { p: { _: 'Set size to sm or lg for .pagination-sm or .pagination-lg. Set theme for a contextual .theme-* class on .pagination. Use flex utilities such as justify-content-center or justify-content-end through class for alignment. Bootstrap defines the Sass $pagination-sizes map with sm and lg sizes.' } },
    ]);
}

export default com(Css);
