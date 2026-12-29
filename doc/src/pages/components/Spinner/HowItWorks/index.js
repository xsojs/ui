import com from '@xso/com';

function HowItWorks() {
    this.view(() => [
        { h3: { _: 'How it works' } },
        { p: { _: 'Spinner renders a CSS-only loading indicator using .spinner-border or .spinner-grow. It uses currentColor for its appearance, so color utilities and the theme prop can customize it easily.' } },
        { ul: { _: [
            { li: { _: 'Use type: "border" for a rotating border spinner, or type: "grow" (or grow: true) for a growing spinner.' } },
            { li: { _: 'Set theme to a Bootstrap theme color to apply an fg-* text color class. Spinners use currentColor.' } },
            { li: { _: 'Set size to sm for a smaller spinner that fits inside other components. Set width and height for custom dimensions.' } },
            { li: { _: 'Spinner defaults role to "status" and renders a visually hidden Loading… label. Set ariaHidden to true for decorative spinners inside components that already announce loading state.' } },
            { li: { _: 'Spinner is CSS-only and needs no JavaScript plugin. Toggle loading visibility and loading states in your application code.' } },
            { li: { _: 'Animate custom SVG spinners with the spinner-rotate class on an Icon component.' } },
        ] } },
    ]);
}

export default com(HowItWorks);
