import com from '@xso/com';

function HowItWorks() {
    this.view(() => [
        { h3: { _: 'How it works' } },
        { p: { _: 'Placeholder renders a decorative loading placeholder element with the .placeholder class and optional sizing, color, and dimensions. Placeholders are built with HTML and CSS only and require no JavaScript.' } },
        { ul: { _: [
            { li: { _: 'Use width classes such as col-6 or w-75, or the width and height props, to size placeholders.' } },
            { li: { _: 'Set size to xs, sm, or lg for smaller or larger placeholders. Size is based on the typography of the parent element.' } },
            { li: { _: 'Set theme to a Bootstrap theme color to apply a bg-* class, or use class with background utilities or custom styles.' } },
            { li: { _: 'Set disabled to true when using a placeholder as a modifier on a button-like element. Use tag to change the rendered element.' } },
            { li: { _: 'Add placeholder-wave, placeholder-pulse, or placeholder-glow to a parent element to animate its Placeholder children.' } },
            { li: { _: 'Placeholder defaults ariaHidden to true. Toggling placeholder visibility and swapping in real content requires your own application JavaScript.' } },
        ] } },
    ]);
}

export default com(HowItWorks);
