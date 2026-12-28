import com from '@xso/com';

function HowItWorks() {
    this.view(() => [
        { h3: { _: 'How it works' } },
        { p: { _: 'Cards are flexbox containers with no default padding or margin. Use Card.Body for padded content, use utilities for spacing and layout, and choose any semantic element with the tag prop.' } },
        { ul: { _: [
            { li: { _: 'Card has no padding by default; wrap content in Card.Body for padding.' } },
            { li: { _: 'Cards have no margin by default; use spacing or gap utilities.' } },
            { li: { _: 'Cards can contain text, images, lists, navigation, and most HTML content.' } },
            { li: { _: 'Set tag on Card to use section, article, or another semantic element.' } },
        ] } },
    ]);
}

export default com(HowItWorks);
