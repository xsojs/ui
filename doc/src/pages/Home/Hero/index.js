import com from "@xso/com";
import css from "@xso/css";
import { navigateTo } from "@xso/router";
import { Badge, Button } from "@xso/ui";

import style from "../styles.js";

const highlights = [
    { theme: 'primary', label: 'Bootstrap 6' },
    { theme: 'accent', label: 'Reactive state' },
    { theme: 'success', label: 'Zero JSX' },
    { theme: 'secondary', label: 'Bun ready' },
];

function Hero() {
    const scrollToInstall = () => {
        const target = document.getElementById('install-bun');
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };
    this.view(() => [
        { section: {
            class: css(style.hero),
            'aria-labelledby': 'home-hero-title',
            _: [
                { div: { class: css(style.badges), _: highlights.map(({ theme, label }) => ({
                    [Badge]: {
                        mode: 'subtle',
                        theme,
                        pill: true,
                        _: label,
                    },
                })) } },
                { h1: {
                    id: 'home-hero-title',
                    class: css(style.title),
                    _: [
                        'Build reactive interfaces with ',
                        { span: { class: css(style.titleAccent), _: 'XSO UI' } },
                        ' and Bootstrap 6.',
                    ],
                } },
                { p: {
                    class: css(style.lead),
                    _: 'XSO UI is a lightweight, JavaScript-first component library built on Bootstrap 6. It brings reactive state, reusable components, and Bootstrap’s accessibility and styling together without JSX or heavy abstractions—so you can move from idea to interface faster.',
                } },
                { div: { class: css(style.actions), _: [
                    { [Button]: {
                        mode: 'base',
                        size: 'lg',
                        class: css(style.getStartedButton),
                        onClick: scrollToInstall,
                        _: 'Get started',
                    } },
                    { [Button]: {
                        mode: 'outline',
                        theme: 'secondary',
                        size: 'lg',
                        onClick: () => navigateTo('/components'),
                        _: 'Browse components',
                    } },
                ] } },
            ],
        } },
    ]);
}

export default com(Hero);
