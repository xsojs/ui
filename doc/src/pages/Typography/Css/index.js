import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'Bootstrap defines font-size and line-height CSS custom properties in the root, generated from the Sass font-size map. Headings, paragraphs, description lists, and legends use dedicated CSS variables for real-time customization.' } },
        { h4: { _: 'Sass maps' } },
        { p: { _: 'The $font-sizes map defines the type scale. Each key stores font-size and line-height values, and larger sizes use clamp() for responsive scaling. Override individual keys or remove keys by setting them to null.' } },
        { h4: { _: 'Sass loops' } },
        { p: { _: 'The font-size map generates the root font-size variables as well as the .fs-* and text size utility classes.' } },
    ]);
}

export default com(Css);
