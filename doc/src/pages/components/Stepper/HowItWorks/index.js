import com from '@xso/com';

function HowItWorks() {
    this.view(() => [
        { h3: { _: 'How it works' } },
        { p: { _: 'Stepper renders a Bootstrap stepper built with CSS Grid and an ordered list by default. Steps are shown vertically by default and can be switched to a horizontal equal-width grid with the horizontal prop.' } },
        { ul: { _: [
            { li: { _: 'Use Stepper with Stepper.Item children. Set active to mark completed or current steps and theme to apply contextual colors to the active step number and connector.' } },
            { li: { _: 'Set horizontal to true for a horizontal stepper, or to a breakpoint name such as sm, md, lg, xl, or 2xl for a responsive horizontal stepper. Responsive horizontal steppers use container queries, so wrap them in a contains-inline parent.' } },
            { li: { _: 'Set gap to customize the spacing between steps through --bs-stepper-gap, or set CSS variables directly with style.' } },
            { li: { _: 'Wrap a horizontal stepper in Stepper.Overflow to enable horizontal scrolling within its container when steps overflow.' } },
            { li: { _: 'Use Stepper.Link for anchor steps and Stepper.Button for button steps. Stepper.Item also accepts tag, href, active, disabled, theme, and ariaCurrent.' } },
            { li: { _: 'Stepper is CSS-only and requires no JavaScript plugin.' } },
        ] } },
    ]);
}

export default com(HowItWorks);
