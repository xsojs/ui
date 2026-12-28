import com from '@xso/com';

function Accessibility() {
    this.view(() => [
        { h3: { _: 'Accessibility' } },
        { p: { _: 'Give every dialog an accessible name. Set ariaLabelledBy to the id of its visible Dialog.Title, or use ariaLabel when there is no visible title. Keep a visible close button in the header.' } },
        { ul: { _: [
            { li: { _: 'Modal dialogs trap focus inside the dialog and return focus to the trigger when closed.' } },
            { li: { _: 'Use autofocus on the safest action for destructive dialogs, such as Cancel instead of Delete.' } },
            { li: { _: 'For long content, consider adding tabindex="-1" and autofocus to Dialog.Title so focus starts at the heading.' } },
            { li: { _: 'Use keyboard: false only when Escape should not close the dialog, and provide another clear way to close it.' } },
        ] } },
    ]);
}

export default com(Accessibility);
