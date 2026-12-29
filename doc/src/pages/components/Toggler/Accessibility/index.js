import com from '@xso/com';

function Accessibility() {
    this.view(() => [
        { h3: { _: 'Accessibility' } },
        { p: { _: 'Toggler responds to click events. Use accessible triggers and make toggled state understandable to keyboard and assistive technology users.' } },
        { ul: { _: [
            { li: { _: 'Use Button or a native button element for toggler triggers so they are focusable and keyboard operable. A clickable div or span rendered by Toggler is not keyboard accessible by default.' } },
            { li: { _: 'When using non-button triggers for self-toggling elements, add role: "button" and implement keyboard behavior; prefer Button for actions.' } },
            { li: { _: 'Toggling a class or visual utility does not announce state changes. Use semantic attributes such as hidden or disabled when toggling visibility or availability, and synchronize ARIA state in application code when needed.' } },
            { li: { _: 'If toggling hidden on an element, keep the trigger outside the hidden target so users can toggle it back and focus does not become lost.' } },
            { li: { _: 'Use toggle.bs.toggler and toggled.bs.toggler events to synchronize labels, aria attributes, or other UI state. Call preventDefault on toggle.bs.toggler to cancel a toggle.' } },
            { li: { _: 'Avoid using togglers for task-critical navigation or complex form flows where dedicated components and clearer state management are more appropriate.' } },
        ] } },
    ]);
}

export default com(Accessibility);
