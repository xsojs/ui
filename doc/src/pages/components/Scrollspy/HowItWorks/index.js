import com from '@xso/com';

function HowItWorks() {
    this.view(() => [
        { h3: { _: 'How it works' } },
        { p: { _: 'Scrollspy toggles .active on anchor elements whose href targets a section inside the spied container. It works with Nav, ListGroup, Menus, and any other anchor elements on the page.' } },
        { ul: { _: [
            { li: { _: 'Scrollspy requires a navigation or set of anchor links plus a scrollable container. The container can be the body or an element with a height and overflow-y.' } },
            { li: { _: 'Set target to a selector for the navigation element. The component renders data-bs-spy="scroll" and data-bs-target on the spied container and initializes Bootstrap ScrollSpy from props.' } },
            { li: { _: 'Anchor href values must resolve to element ids inside the spied container. Links without a resolvable visible target are ignored.' } },
            { li: { _: 'Set tabindex to 0 on the scrollable container when it contains no focusable elements so keyboard users can scroll it. Scrollspy sets tabindex to 0 by default.' } },
            { li: { _: 'Set smoothScroll to true to smoothly scroll to a section when its link is clicked, then update the URL hash and move focus to the section.' } },
            { li: { _: 'Nested Navs are supported: when a nested link becomes active, its parent nav items also receive .active. Active menu items also activate their menu toggle.' } },
        ] } },
        { h4: { _: 'Detection' } },
        { p: { _: 'Scrollspy uses IntersectionObserver and an activation line near the top of the scroll container. The active section is the deepest section whose top has passed the activation line; in gaps the last active section stays active, at the top the first section stays active, and at the bottom the last section is activated.' } },
        { p: { _: 'Set topMargin to a percentage or pixel value to position the activation line, such as 96px below a sticky navbar. Set rootMargin to pass a raw IntersectionObserver rootMargin string; it takes precedence over topMargin.' } },
    ]);
}

export default com(HowItWorks);
