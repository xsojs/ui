import com from '@xso/com';

function ResponsiveFontSizes() {
    this.view(() => [
        { h3: { _: 'Responsive font sizes' } },
        { p: { _: 'Bootstrap uses CSS clamp() so font sizes scale smoothly across device and viewport sizes. Use the .fs-* classes or the global font-size variables to apply this scale.' } },
    ]);
}

export default com(ResponsiveFontSizes);
