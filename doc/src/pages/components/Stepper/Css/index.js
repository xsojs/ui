import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'Stepper styles use CSS variables for step size, spacing, typography, connector track, background color, and active colors. Override them with the style prop, the gap prop, or custom CSS.' } },
        { ul: { _: [
            { li: { _: 'Dimensions and spacing: --bs-stepper-size, --bs-stepper-gap, --bs-stepper-text-gap, and --bs-stepper-track-size.' } },
            { li: { _: 'Typography: --bs-stepper-font-size.' } },
            { li: { _: 'Colors: --bs-stepper-bg, --bs-stepper-active-color, and --bs-stepper-active-bg. Item theme classes override active colors through theme variables.' } },
            { li: { _: 'Alignment: --bs-stepper-align-items controls item alignment and defaults to center.' } },
        ] } },
        { h4: { _: 'Modifiers' } },
        { p: { _: 'Stepper maps horizontal to .stepper-horizontal or responsive container-query classes such as sm:stepper-horizontal through 2xl:stepper-horizontal. Wrap responsive horizontal steppers in .contains-inline. Stepper.Overflow renders .stepper-overflow with container-type: inline-size and horizontal scrolling. Add .active and .theme-* on Stepper.Item for state and color. Bootstrap provides the stepper-horizontal Sass mixin and tokens.' } },
    ]);
}

export default com(Css);
