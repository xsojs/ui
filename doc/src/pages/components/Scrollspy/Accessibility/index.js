import com from '@xso/com';

function Accessibility() {
    this.view(() => [
        { h3: { _: 'Accessibility' } },
        { p: { _: 'Scrollspy updates visual active states based on scroll position. Keep the scroll container and navigation accessible for keyboard and assistive technology users.' } },
        { ul: { _: [
            { li: { _: 'Scrollspy sets tabindex to 0 on the spied container by default so keyboard users can scroll it when it has no focusable children. Set tabindex to null to omit it or adjust it as needed.' } },
            { li: { _: 'Use clear, descriptive link text. Each href must resolve to a visible section id inside the spied container.' } },
            { li: { _: 'Scrollspy toggles .active classes only. If your navigation requires aria-current, synchronize it with the active link in your application code.' } },
            { li: { _: 'With smoothScroll enabled, Scrollspy moves focus to the target section after scrolling and updates the URL hash with replaceState. Sections receive tabindex="-1" when needed.' } },
            { li: { _: 'When navigation contains a Menu trigger, active menu items also mark their toggle as active.' } },
            { li: { _: 'Call refresh after a hidden scrollspy container becomes visible, or after adding or removing sections.' } },
        ] } },
    ]);
}

export default com(Accessibility);
