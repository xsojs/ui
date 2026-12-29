import com from '@xso/com';

function Accessibility() {
    this.view(() => [
        { h3: { _: 'Accessibility' } },
        { p: { _: 'Placeholders are decorative loading indicators. Make sure loading state and completion are communicated to assistive technology users.' } },
        { ul: { _: [
            { li: { _: 'Placeholder defaults ariaHidden to true, adding aria-hidden="true" so placeholder content is hidden from screen readers. Set ariaHidden to false when the element should be exposed.' } },
            { li: { _: 'Use aria-live or another status announcement to inform screen reader users that content is loading, and update it when real content replaces the placeholders.' } },
            { li: { _: 'Swapping placeholders with real content requires application JavaScript. Placeholders are styling only.' } },
            { li: { _: 'Animations respect prefers-reduced-motion: Bootstrap disables placeholder-wave and placeholder-pulse animations when reduced motion is requested.' } },
            { li: { _: 'Size placeholders with meaningful classes or the width and height props so the loaded content does not cause large layout shifts.' } },
        ] } },
    ]);
}

export default com(Accessibility);
