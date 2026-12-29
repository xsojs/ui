import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { h4: { _: 'Variables' } },
        { p: { _: 'Tab panes use CSS variables for their fade-in transition. Override them through the style prop, a custom class, or custom CSS.' } },
        { ul: { _: [
            { li: { _: 'Pane transition: --bs-tab-pane-transition-property, --bs-tab-pane-transition-duration, and --bs-tab-pane-transition-timing.' } },
        ] } },
        { h4: { _: 'Classes' } },
        { p: { _: 'Tab renders .tab-content and Tab.Pane renders .tab-pane. Active panes receive .active and .show and are displayed as block; inactive panes are hidden. Set instant to true to add .tab-pane-instant and skip the fade transition. The transition only applies when the user has not requested reduced motion. Nav and ListGroup provide the trigger styles.' } },
    ]);
}

export default com(Css);
