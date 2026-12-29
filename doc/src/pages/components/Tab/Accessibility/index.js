import com from '@xso/com';

function Accessibility() {
    this.view(() => [
        { h3: { _: 'Accessibility' } },
        { p: { _: 'Dynamic tabbed interfaces follow the ARIA tabs pattern. Tab initializes its triggers so roles, aria-selected, and roving tabindex are applied to the tab list and panes.' } },
        { ul: { _: [
            { li: { _: 'Use Nav with tabs or pills and role: "tablist", or let Tab initialize the tablist role. Provide Tab.Pane ariaLabelledBy pointing to the trigger id; Tab.Pane defaults role to "tabpanel" and tabindex to 0.' } },
            { li: { _: 'Prefer button triggers using Nav.Button for dynamic content changes rather than anchors that navigate to a new page or location.' } },
            { li: { _: 'Only the active tab receives keyboard focus. Use arrow keys to move between tabs and Home and End to jump to the first and last tab. The plugin treats up/down and left/right as previous/next regardless of orientation.' } },
            { li: { _: 'Set ariaOrientation to "vertical" on Nav for vertical tab lists.' } },
            { li: { _: 'Keep tab panels focusable with tabindex="0" unless meaningful content inside the panel is already focusable. Tab.Pane provides tabindex="0" by default.' } },
            { li: { _: 'Do not place tab triggers inside a Menu. The Tab plugin does not support tabs in menus.' } },
            { li: { _: 'Ensure only one tab is active in a tab list and mark its trigger and pane as active.' } },
        ] } },
    ]);
}

export default com(Accessibility);
