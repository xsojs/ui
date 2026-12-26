import com from '@xso/com';

function TextUtilities() {
    this.view(() => [
        { h3: { _: 'Text utilities' } },
        { p: { _: 'Use Bootstrap text utilities to change alignment, transform, style, weight, line-height, decoration, wrapping, and color without custom CSS.' } },
        { ul: { _: [
            { li: { _: 'Font family, font size, font style, and font weight utilities.' } },
            { li: { _: 'Line height and vertical alignment utilities.' } },
            { li: { _: 'Text alignment, transform, decoration, wrapping, and color utilities.' } },
        ] } },
    ]);
}

export default com(TextUtilities);
