import com from '@xso/com';

function HowItWorks() {
    this.view(() => [
        { h3: { _: 'How it works' } },
        { p: { _: 'Tab renders the .tab-content container and Tab.Pane renders each .tab-pane panel. Use existing Nav or ListGroup components as triggers by setting toggle to "tab" and target to the matching pane selector or href.' } },
        { ul: { _: [
            { li: { _: 'Tab finds triggers targeting its panes and initializes Bootstrap Tab instances for them, setting ARIA roles, aria-selected, and roving tabindex.' } },
            { li: { _: 'Mark the initially selected trigger and pane with active. The Tab.Pane adds show and active classes for the selected pane.' } },
            { li: { _: 'Use Nav.Button for button triggers, or ListGroup.Link with href targets for list group triggers.' } },
            { li: { _: 'Set hash to true on Tab.Pane to add data-bs-hash so matching URL fragments activate that pane.' } },
            { li: { _: 'Panes fade in by default. Set instant to true on Tab.Pane to skip the fade, or customize the transition with CSS variables.' } },
            { li: { _: 'Tab.Pane defaults role to "tabpanel" and tabindex to 0 for keyboard access. Set ariaLabelledBy to the trigger id.' } },
            { li: { _: 'Triggers inside a Menu are not supported by the Tab plugin.' } },
        ] } },
    ]);
}

export default com(HowItWorks);
