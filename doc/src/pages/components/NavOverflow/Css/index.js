import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Classes' } },
        { p: { _: 'Nav overflow styles use layout containment and utility classes instead of component-specific CSS variables. Override spacing or sizing through the style prop or custom CSS.' } },
        { ul: { _: [
            { li: { _: '.nav-overflow is the wrapper with container-type: inline-size, flex sizing, and min-width: 0 so it can shrink inside flex layouts.' } },
            { li: { _: '.nav-overflow > .nav keeps the nav on one line without wrapping, and its direct .nav-item children do not shrink.' } },
            { li: { _: '.nav-overflow-item positions the overflow toggle at the end of the nav with margin-inline-start: auto.' } },
            { li: { _: '.nav-overflow-icon centers the toggle icon, and .nav-overflow-text holds the toggle label.' } },
            { li: { _: '.nav-overflow-keep prevents an item from moving into the overflow menu. Set keep on Nav.Item instead of adding the class manually.' } },
            { li: { _: '.nav-overflow-toggle and .nav-overflow-menu let you provide custom toggle markup. Nav.Overflow adds .nav-overflow-initialized after its first calculation.' } },
            { li: { _: 'Items moved into the menu receive the data-bs-nav-overflow attribute and are hidden with .d-none.' } },
        ] } },
        { h4: { _: 'Breakpoints' } },
        { p: { _: 'The collapseBelow prop accepts a breakpoint name that resolves from --bs-breakpoint-xs, --bs-breakpoint-sm, --bs-breakpoint-md, --bs-breakpoint-lg, --bs-breakpoint-xl, or --bs-breakpoint-2xl.' } },
    ]);
}

export default com(Css);
