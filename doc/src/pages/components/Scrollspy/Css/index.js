import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { p: { _: 'Scrollspy has no dedicated CSS variables or component styles. It adds and removes the .active class on matching links and activates parent nav items and menu toggles.' } },
        { ul: { _: [
            { li: { _: 'The scrollable container needs a height and overflow-y: auto or scroll, configured through the style or class prop.' } },
            { li: { _: 'Active link styling comes from the navigation or list group component used, such as Nav pills, Nav underline, ListGroup links, or a Menu item.' } },
            { li: { _: 'Nested navigation parents receive .active when a child link is active, leveraging the parent active styles of the Nav component.' } },
            { li: { _: 'Smooth scrolling respects prefers-reduced-motion and jumps instantly when reduced motion is requested.' } },
        ] } },
    ]);
}

export default com(Css);
