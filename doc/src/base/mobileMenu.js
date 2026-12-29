const MOBILE_MENU_CLASS = 'docs-menu-open';
const MOBILE_MENU_EVENT = 'docs:menu-change';

export function isMobileMenuOpen() {
    if (typeof document === 'undefined') {
        return false;
    }
    return document.documentElement.classList.contains(MOBILE_MENU_CLASS);
}

export function setMobileMenu(open) {
    if (typeof document === 'undefined') {
        return;
    }
    const isOpen = Boolean(open);
    document.documentElement.classList.toggle(MOBILE_MENU_CLASS, isOpen);
    if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent(MOBILE_MENU_EVENT, {
            detail: { open: isOpen },
        }));
    }
}

export function closeMobileMenu() {
    setMobileMenu(false);
}
