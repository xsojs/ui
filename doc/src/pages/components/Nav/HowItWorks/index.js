import com from '@xso/com';

function HowItWorks() {
    this.view(() => [
        { h3: { _: 'How it works' } },
        { p: { _: 'Nav renders a Bootstrap navigation list with flexbox layout, active and disabled states, and modifier props for tabs, pills, underline, fill, justify, and vertical layouts. Compose it with Nav.Item and Nav.Link, or use Nav.Button for button-based triggers.' } },
        { ul: { _: [
            { li: { _: 'Nav renders a ul element with .nav by default. Set tag to ol, nav, or div. With tag: "nav", omit Nav.Item and place links or buttons directly inside Nav.' } },
            { li: { _: 'Set tabs, pills, underline, fill, justified, or vertical to apply the matching Bootstrap modifier classes.' } },
            { li: { _: 'Set active and ariaCurrent on Nav.Link or Nav.Button to mark the current selection. Set disabled for disabled links and buttons.' } },
            { li: { _: 'Set menuToggle to true on a link or button to add data-bs-toggle="menu" and pair it with Menu for drop-down navigation.' } },
            { li: { _: 'Set toggle: "tab" and target on links or buttons to use the Bootstrap Tab plugin with tab panes.' } },
            { li: { _: 'Use class with flex utilities for alignment, responsive stacking, and custom layouts. Set bar to true for .navbar-nav alongside .nav and scroll to add .navbar-nav-scroll.' } },
            { li: { _: 'Wrap Nav in Nav.Overflow to automatically move overflowing items into a More menu. Set keep on Nav.Item to always keep an item visible.' } },
        ] } },
    ]);
}

export default com(HowItWorks);
