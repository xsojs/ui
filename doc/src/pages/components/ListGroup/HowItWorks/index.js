import com from '@xso/com';

function HowItWorks() {
    this.view(() => [
        { h3: { _: 'How it works' } },
        { p: { _: 'ListGroup renders a Bootstrap list group and exposes subcomponents for static items, links, and buttons. Use ListGroup.Item, ListGroup.Link, and ListGroup.Button to build lists of content.' } },
        { ul: { _: [
            { li: { _: 'ListGroup renders a ul element with .list-group, or an ol element when numbered is true. Set tag to render another element.' } },
            { li: { _: 'ListGroup.Item renders li by default. ListGroup.Link and ListGroup.Button render a or button elements and add .list-group-item-action automatically.' } },
            { li: { _: 'Set active and ariaCurrent on items to mark the current selection, and disabled to style or disable an item.' } },
            { li: { _: 'Set flush to remove borders and rounded corners, numbered for CSS counters, and horizontal to switch to a horizontal layout.' } },
            { li: { _: 'Responsive horizontal variants use container queries. Wrap the list group in a parent with the contains-inline utility; horizontal and flush cannot be combined.' } },
            { li: { _: 'Use theme on ListGroup.Item or ListGroup.Link for contextual colors. Theme colors are visual only.' } },
            { li: { _: 'ListGroup is CSS-only and requires no JavaScript plugin. Bootstrap’s Tab plugin can also use list group items as tab triggers.' } },
        ] } },
    ]);
}

export default com(HowItWorks);
