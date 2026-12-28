import com from '@xso/com';

function Accessibility() {
    this.view(() => [
        { h3: { _: 'Accessibility' } },
        { p: { _: 'Accordion uses native details and summary elements, which provide accessibility behavior by default.' } },
        { ul: { _: [
            { li: { _: 'Screen readers announce the expanded or collapsed state automatically.' } },
            { li: { _: 'Keyboard navigation works out of the box with Enter and Space.' } },
            { li: { _: 'The summary element is focusable by default.' } },
            { li: { _: 'No ARIA attributes are required because the semantics are built into the elements.' } },
        ] } },
    ]);
}

export default com(Accessibility);
