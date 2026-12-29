import com from "@xso/com";
import { Tab as BootstrapTab } from "bootstrap";

import baseProps from "../utils/baseProps";

import Pane from "./Pane";

const Tab = com(function Tab(props) {
    const {
        tag = 'div',
        _
    } = props;
    const tagName = tag || 'div';
    const ref = this.ref();
    const initializedTriggers = [];
    const setup = () => {
        const root = ref.current;
        if (!root) {
            return;
        }
        const paneIds = new Set(
            [...root.querySelectorAll('.tab-pane')]
                .map((pane) => pane.id)
                .filter(Boolean)
        );
        if (paneIds.size === 0) {
            return;
        }
        const triggers = document.querySelectorAll('[data-bs-toggle="tab"]');
        triggers.forEach((trigger) => {
            if (BootstrapTab.getInstance(trigger)) {
                return;
            }
            const targetSelector = trigger.getAttribute('data-bs-target');
            const href = trigger.getAttribute('href');
            let targetId = null;
            if (targetSelector && targetSelector.startsWith('#')) {
                targetId = targetSelector.substring(1);
            } else if (href && href.startsWith('#')) {
                targetId = href.substring(1);
            }
            if (!targetId || !paneIds.has(targetId)) {
                return;
            }
            new BootstrapTab(trigger);
            initializedTriggers.push(trigger);
        });
    };
    this.mount(() => {
        setup();
    });
    this.unmount(() => {
        for (const trigger of initializedTriggers) {
            const instance = BootstrapTab.getInstance(trigger);
            if (instance) {
                instance.dispose();
            }
        }
        initializedTriggers.length = 0;
    });
    this.view(()=> [
        ref.set({ [tagName]: {
            ...baseProps(props, { class: 'tab-content' }),
            _
        } })
    ]);
});

Tab.Pane = Pane;

export default Tab;
