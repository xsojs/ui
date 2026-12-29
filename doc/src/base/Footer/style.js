import vars from "../../styles/vars.js";

const mobileMedia = '@media only screen and (max-width: 767.98px)';

const style = {
    footer: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        minHeight: vars.header.height,
        padding: '0 1.25rem',
        marginTop: '10px',
        marginLeft: vars.aside.width,
        marginRight: vars.aside.width,
        backgroundColor: 'var(--docs-header-bg)',
        color: 'var(--docs-header-fg)',
        borderTop: '1px solid var(--docs-header-border)',
        transition: 'background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease',
        '@media only screen and (max-width: 1023.98px)': {
            marginRight: '0',
        },
        [mobileMedia]: {
            marginLeft: '0',
            padding: '0 0.55rem',
            gap: '0.35rem',
        },
    },
    brand: {
        display: 'inline-flex',
        alignItems: 'center',
        flexShrink: '0',
        color: 'inherit',
        textDecoration: 'none',
        transition: 'opacity 0.15s ease',
        ':hover': {
            opacity: '0.86',
        },
        ':focus-visible': {
            outline: 'var(--bs-focus-ring)',
            outlineOffset: '4px',
            borderRadius: '0.35rem',
        },
    },
    logo: {
        display: 'block',
        height: '1.9rem',
        width: 'auto',
        maxWidth: '150px',
        [mobileMedia]: {
            height: '1.45rem',
            maxWidth: '105px',
        },
    },
    actions: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.65rem',
        flexShrink: '0',
        [mobileMedia]: {
            gap: '0.35rem',
        },
    },
    siteLink: {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '2.25rem',
        padding: '0 0.65rem',
        color: 'var(--docs-header-muted)',
        backgroundColor: 'var(--docs-control-bg)',
        border: '1px solid var(--docs-header-border)',
        borderRadius: '0.55rem',
        fontSize: '0.8rem',
        fontWeight: '500',
        textDecoration: 'none',
        whiteSpace: 'nowrap',
        transition: 'color 0.15s ease, background-color 0.15s ease, border-color 0.15s ease',
        ':hover': {
            color: 'var(--docs-header-fg)',
            backgroundColor: 'var(--docs-control-hover)',
            borderColor: 'var(--docs-header-border)',
        },
        ':focus-visible': {
            outline: 'var(--bs-focus-ring)',
            outlineOffset: '2px',
        },
        [mobileMedia]: {
            height: '2rem',
            padding: '0 0.45rem',
            fontSize: '0.75rem',
        },
    },
    githubLink: {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '2.25rem',
        height: '2.25rem',
        color: 'var(--docs-header-muted)',
        backgroundColor: 'var(--docs-control-bg)',
        border: '1px solid var(--docs-header-border)',
        borderRadius: '0.55rem',
        textDecoration: 'none',
        transition: 'color 0.15s ease, background-color 0.15s ease, border-color 0.15s ease, transform 0.15s ease',
        ':hover': {
            color: 'var(--docs-header-fg)',
            backgroundColor: 'var(--docs-control-hover)',
            borderColor: 'var(--docs-header-border)',
            transform: 'translateY(-1px)',
        },
        ':focus-visible': {
            outline: 'var(--bs-focus-ring)',
            outlineOffset: '2px',
        },
        [mobileMedia]: {
            width: '2rem',
            height: '2rem',
        },
    },
};

export default style;
