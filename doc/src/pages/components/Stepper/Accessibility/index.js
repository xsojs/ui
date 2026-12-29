import com from '@xso/com';

function Accessibility() {
    this.view(() => [
        { h3: { _: 'Accessibility' } },
        { p: { _: 'Stepper is a CSS-only visual component. Use semantic markup, clear labels, and appropriate ARIA state to communicate progress to all users.' } },
        { ul: { _: [
            { li: { _: 'Stepper renders an ol with li items by default, giving the steps ordered list semantics.' } },
            { li: { _: 'Set ariaCurrent on the current step to add aria-current="step". Use true for a shorthand mapping to "step".' } },
            { li: { _: 'Use Stepper.Overflow for overflowing horizontal steppers so keyboard users can scroll. It defaults tabindex to 0 and applies role="region" when ariaLabel is provided.' } },
            { li: { _: 'Use Stepper.Link with role="button" for in-page anchor steps, or use Stepper.Button for button steps. Provide clear labels for each step.' } },
            { li: { _: 'Theme and active colors are visual only. Make sure step state is clear from labels, badges, or helper text as well.' } },
            { li: { _: 'Updating active steps requires application logic; Stepper has no JavaScript plugin.' } },
        ] } },
    ]);
}

export default com(Accessibility);
