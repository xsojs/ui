import com from '@xso/com';

function HowItWorks() {
    this.view(() => [
        { h3: { _: 'How it works' } },
        { p: { _: 'Nav.Overflow wraps a Nav and automatically detects when navigation items do not fit within the wrapper. Overflowing items move into a More menu, providing responsive navigation without different markup for each screen size.' } },
        { ul: { _: [
            { li: { _: 'Wrap Nav in Nav.Overflow. The component renders the .nav-overflow wrapper and initializes the Bootstrap NavOverflow plugin instance from props.' } },
            { li: { _: 'It responds to container size, not viewport size. The wrapper is measured with a ResizeObserver, so it works in embedded contexts and responsive containers.' } },
            { li: { _: 'Overflowing items are cloned into a More menu while the original items are hidden. A nav item that hosts a Menu becomes a submenu of the overflow menu instead.' } },
            { li: { _: 'It works with all Nav styles: default, pills, tabs, and underline. Active and disabled states are preserved in the overflow menu.' } },
            { li: { _: 'Set keep on Nav.Item to prevent it from moving to the overflow menu. Use collapseBelow to collapse all items below a wrapper width.' } },
        ] } },
    ]);
}

export default com(HowItWorks);
