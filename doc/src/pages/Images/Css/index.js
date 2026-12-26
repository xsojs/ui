import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'Bootstrap’s .img-thumbnail class uses CSS variables for its padding, border, radius, and shadow. The .figure and .figure-caption classes also expose CSS variables for spacing, font size, and caption color.' } },
    ]);
}

export default com(Css);
