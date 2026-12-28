import com from '@xso/com';

function Accessibility() {
    this.view(() => [
        { h3: { _: 'Accessibility' } },
        { p: { _: 'ListGroup renders semantic ul, ol, or div markup depending on tag, with li items by default. Use actionable components and ARIA state attributes to keep the list understandable for assistive technologies.' } },
        { ul: { _: [
            { li: { _: 'Use ListGroup.Link or ListGroup.Button for actionable items so hover, focus, active, and disabled states apply. Keep non-interactive content as ListGroup.Item.' } },
            { li: { _: 'Set active and ariaCurrent on the selected item to identify the current selection.' } },
            { li: { _: 'Set disabled to true. Links receive aria-disabled="true", and buttons use the native disabled attribute.' } },
            { li: { _: 'Always pair Checkbox and Radio controls with a Field label. Add ariaLabel when no visible label is used.' } },
            { li: { _: 'Theme colors are visual only. Make sure each item’s meaning is clear from its text or other content.' } },
        ] } },
    ]);
}

export default com(Accessibility);
