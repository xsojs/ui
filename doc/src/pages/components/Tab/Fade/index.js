import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Nav, Tab} from "@xso/ui";
import {tabItem, tabPane} from "../helpers";

function Fade() {
    this.view(() => [
        { h3: { _: 'Fade effect' } },
        { p: { _: 'Every Tab.Pane fades in as it becomes active, while the previous pane leaves immediately. Set instant to true on Tab.Pane to add .tab-pane-instant and skip the fade, or retune the transition with the --bs-tab-pane-transition-* CSS variables.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav]: { tabs: true, id: 'fadeTab', role: 'tablist', _: [
                    tabItem('Default fade', { id: 'fade-home-tab', target: '#fade-home', active: true }),
                    tabItem('Instant', { id: 'fade-profile-tab', target: '#fade-profile' }),
                ] } },
                { [Tab]: { id: 'fadeTabContent', _: [
                    tabPane('Default fade', { id: 'fade-home', active: true, ariaLabelledBy: 'fade-home-tab' }),
                    tabPane('Instant', { id: 'fade-profile', instant: true, ariaLabelledBy: 'fade-profile-tab' }),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav, Tab} from "@xso/ui";

                function TabFadeExample() {
                    this.view(() => [
                        { [Nav]: { tabs: true, id: 'fadeTab', role: 'tablist', _: [
                            { [Nav.Item]: { _: { [Nav.Button]: {
                                id: 'fade-home-tab',
                                toggle: 'tab',
                                target: '#fade-home',
                                role: 'tab',
                                ariaControls: 'fade-home',
                                ariaSelected: true,
                                active: true,
                                _: 'Default fade',
                            } } } },
                            { [Nav.Item]: { _: { [Nav.Button]: {
                                id: 'fade-profile-tab',
                                toggle: 'tab',
                                target: '#fade-profile',
                                role: 'tab',
                                ariaControls: 'fade-profile',
                                ariaSelected: false,
                                _: 'Instant',
                            } } } },
                        ] } },
                        { [Tab]: { id: 'fadeTabContent', _: [
                            { [Tab.Pane]: {
                                id: 'fade-home',
                                active: true,
                                ariaLabelledBy: 'fade-home-tab',
                                _: { p: { _: 'This pane fades in when activated.' } },
                            } },
                            { [Tab.Pane]: {
                                id: 'fade-profile',
                                instant: true,
                                ariaLabelledBy: 'fade-profile-tab',
                                _: { p: { _: 'This pane appears instantly because instant is true.' } },
                            } },
                        ] } },
                    ]);
                }

                export default com(TabFadeExample);
            `
        } },
    ]);
}

export default com(Fade);
