import com from "@xso/com";
import css from "@xso/css";
import { navigateTo, Router } from "@xso/router";
import { Button, Icon, Image, Navbar } from "@xso/ui";

import { closeMobileMenu, setMobileMenu } from "../mobileMenu.js";

import style from "./style.js";

const THEME_STORAGE_KEY = 'xso-ui-theme';
const THEME_VALUES = ['light', 'dark', 'auto'];
const GITHUB_URL = 'https://github.com/xsojs/ui';

const iconPaths = {
    light: 'M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0m0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13m8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5M3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8m10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0m-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0m9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707M4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708',
    dark: 'M6 .278a.77.77 0 0 1 .08.858 7.2 7.2 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277q.792-.001 1.533-.16a.79.79 0 0 1 .81.316.73.73 0 0 1-.031.893A8.35 8.35 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.75.75 0 0 1 6 .278',
    auto: 'M8 15A7 7 0 1 0 8 1zm0 1A8 8 0 1 1 8 0a8 8 0 0 1 0 16',
    github: 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8',
    menu: 'M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5',
    close: 'M1.146 1.146a.5.5 0 0 1 .708 0L8 7.293l6.146-6.147a.5.5 0 0 1 .708.708L8.707 8l6.147 6.146a.5.5 0 0 1-.708.708L8 8.707l-6.146 6.147a.5.5 0 0 1-.708-.708L7.293 8 1.146 1.854a.5.5 0 0 1 0-.708',
};

const themeModes = [
    { value: 'light', label: 'Light', icon: 'light' },
    { value: 'dark', label: 'Dark', icon: 'dark' },
    { value: 'auto', label: 'Auto', icon: 'auto' },
];

function iconSvg(path, size = 16) {
    return { [Icon]: {
        size,
        _: { path: { d: path } },
    } };
}

function getInitialMode() {
    if (typeof window === 'undefined') {
        return 'auto';
    }
    try {
        const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
        if (THEME_VALUES.includes(saved)) {
            return saved;
        }
    } catch (error) {
        // Ignore storage access errors.
    }
    return 'auto';
}

function getMediaQuery() {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
        return null;
    }
    return window.matchMedia('(prefers-color-scheme: dark)');
}

function resolveTheme(mode) {
    if (mode === 'auto') {
        const media = getMediaQuery();
        return media && media.matches ? 'dark' : 'light';
    }
    return mode === 'dark' ? 'dark' : 'light';
}

function applyTheme(mode) {
    if (typeof document === 'undefined') {
        return;
    }
    const resolved = resolveTheme(mode);
    document.documentElement.setAttribute('data-bs-theme', resolved);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
        meta.setAttribute('content', resolved === 'dark' ? '#0E1116' : '#FFFFFF');
    }
}

function Header() {
    const initialMode = getInitialMode();
    applyTheme(initialMode);
    const mode = this.state(initialMode);
    const menuOpen = this.state(false);
    const media = getMediaQuery();

    const setMode = (value) => {
        if (!THEME_VALUES.includes(value)) {
            return;
        }
        try {
            window.localStorage.setItem(THEME_STORAGE_KEY, value);
        } catch (error) {
            // Ignore storage access errors.
        }
        applyTheme(value);
        if (mode.val !== value) {
            mode.$val = value;
        }
    };

    const onSystemThemeChange = () => {
        if (mode.val === 'auto') {
            applyTheme('auto');
        }
    };

    const onStorageChange = (event) => {
        if (event.key === THEME_STORAGE_KEY && THEME_VALUES.includes(event.newValue) && event.newValue !== mode.val) {
            mode.$val = event.newValue;
            applyTheme(event.newValue);
        }
    };

    const onMenuChange = (event) => {
        const open = Boolean(event.detail && event.detail.open);
        if (menuOpen.val !== open) {
            menuOpen.$val = open;
        }
    };

    const onMenuKeydown = (event) => {
        if (event.key === 'Escape' && menuOpen.val) {
            closeMobileMenu();
        }
    };

    const onMenuResize = () => {
        if (window.innerWidth >= 768 && menuOpen.val) {
            closeMobileMenu();
        }
    };

    const onRouteChange = () => {
        if (menuOpen.val) {
            closeMobileMenu();
        }
    };

    this.mount(() => {
        applyTheme(mode.val);
        if (media) {
            if (media.addEventListener) {
                media.addEventListener('change', onSystemThemeChange);
            } else if (media.addListener) {
                media.addListener(onSystemThemeChange);
            }
        }
        window.addEventListener('storage', onStorageChange);
        window.addEventListener('docs:menu-change', onMenuChange);
        window.addEventListener('keydown', onMenuKeydown);
        window.addEventListener('resize', onMenuResize);
        Router.addOnChange(onRouteChange);
    });

    this.unmount(() => {
        if (media) {
            if (media.removeEventListener) {
                media.removeEventListener('change', onSystemThemeChange);
            } else if (media.removeListener) {
                media.removeListener(onSystemThemeChange);
            }
        }
        window.removeEventListener('storage', onStorageChange);
        window.removeEventListener('docs:menu-change', onMenuChange);
        window.removeEventListener('keydown', onMenuKeydown);
        window.removeEventListener('resize', onMenuResize);
        Router.removeOnChange(onRouteChange);
        if (typeof document !== 'undefined') {
            document.documentElement.classList.remove('docs-menu-open');
        }
    });

    this.view(() => [
        { [Navbar]: {
            tag: 'header',
            class: css(style.header),
            _: [
                { div: {
                    class: css(style.left),
                    _: [
                        { [Button]: {
                            mode: 'base',
                            class: css(style.mobileMenuButton),
                            active: menuOpen.val,
                            ariaLabel: menuOpen.val ? 'Close navigation menu' : 'Open navigation menu',
                            ariaControls: 'docsSideMenu',
                            ariaExpanded: menuOpen.val,
                            onClick: () => setMobileMenu(!menuOpen.val),
                            _: iconSvg(menuOpen.val ? iconPaths.close : iconPaths.menu, 18),
                        } },
                        { [Navbar.Brand]: {
                            href: '/',
                            class: css(style.brand),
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
                    ],
                } },
                { div: {
                    class: css(style.actions),
                    _: [
                        { a: {
                            href: GITHUB_URL,
                            target: '_blank',
                            rel: 'noopener noreferrer',
                            class: css(style.githubLink),
                            'aria-label': 'View XSO UI on GitHub',
                            title: 'View on GitHub',
                            _: iconSvg(iconPaths.github, 18),
                        } },
                        { div: {
                            class: css(style.themeSwitch),
                            role: 'group',
                            'aria-label': 'Color theme',
                            _: themeModes.map(({ value, label, icon }) => {
                                const active = mode.val === value;
                                return { [Button]: {
                                    mode: 'base',
                                    class: css(style.themeButton),
                                    active,
                                    ariaPressed: active,
                                    ariaLabel: `${label} theme`,
                                    onClick: () => setMode(value),
                                    _: [
                                        iconSvg(iconPaths[icon], 14),
                                        { span: { class: css(style.themeLabel), _: label } },
                                    ],
                                } };
                            }),
                        } },
                    ],
                } },
            ],
        } },
    ]);
}

export default com(Header);
