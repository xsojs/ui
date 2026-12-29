import com from "@xso/com";
import css from "@xso/css";
import { navigateTo } from "@xso/router";
import { Icon, Image } from "@xso/ui";

import style from "./style.js";

const GITHUB_URL = 'https://github.com/xsojs/ui';
const SITE_URL = 'https://xsojs.dev';
const githubPath = 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8';

function Footer() {
    this.view(() => [
        { footer: {
            class: css(style.footer),
            _: [
                { a: {
                    href: '/',
                    class: css(style.brand),
                    'aria-label': 'XSO UI home',
                    onClick: (event) => {
                        event.preventDefault();
                        window.scrollTo({ top: 0, left: 0 });
                        navigateTo('/');
                    },
                    _: { [Image]: {
                        src: '/images/logoui.svg',
                        alt: 'XSO UI',
                        block: true,
                        class: css(style.logo),
                    } },
                } },
                { div: {
                    class: css(style.actions),
                    _: [
                        { a: {
                            href: SITE_URL,
                            target: '_blank',
                            rel: 'noopener noreferrer',
                            class: css(style.siteLink),
                            'aria-label': 'Visit xsojs.dev',
                            _: 'xsojs.dev',
                        } },
                        { a: {
                            href: GITHUB_URL,
                            target: '_blank',
                            rel: 'noopener noreferrer',
                            class: css(style.githubLink),
                            'aria-label': 'View XSO UI on GitHub',
                            title: 'View on GitHub',
                            _: { [Icon]: {
                                size: 18,
                                _: { path: { d: githubPath } },
                            } },
                        } },
                    ],
                } },
            ],
        } },
    ]);
}

export default com(Footer);
