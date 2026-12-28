import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'Carousel styles use CSS variables for indicator colors and sizing, control icon width, visible items, item gap, peek, fade duration, and item transition timing. Set them with the style prop or custom CSS.' } },
    ]);
}

export default com(Css);
