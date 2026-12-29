import vars from "../../styles/vars.js";

const styles = {
    hero: {
        position: 'relative',
        overflow: 'hidden',
        padding: '3.5rem 1.5rem',
        marginBottom: '2.5rem',
        textAlign: 'center',
        border: '1px solid var(--bs-border-color)',
        borderRadius: '1.25rem',
        backgroundColor: 'var(--bs-bg-1)',
        backgroundImage: 'radial-gradient(circle at 15% 15%, rgba(25, 209, 181, 0.16), transparent 38%), radial-gradient(circle at 85% 20%, rgba(255, 76, 123, 0.12), transparent 36%)',
        boxShadow: '0 18px 50px rgba(0, 0, 0, 0.08)',
        '@media only screen and (max-width: 767.98px)': {
            padding: '2.25rem 1rem',
            marginBottom: '2rem',
        },
    },
    badges: {
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '0.5rem',
        marginBottom: '1.5rem',
    },
    title: {
        fontSize: 'clamp(2.25rem, 5vw, 3.75rem)',
        fontWeight: '800',
        lineHeight: '1.08',
        letterSpacing: '-0.03em',
        marginBottom: '1.25rem',
    },
    titleAccent: {
        color: vars.primary,
    },
    lead: {
        maxWidth: '720px',
        margin: '0 auto 1.75rem',
        fontSize: '1.12rem',
        lineHeight: '1.65',
        color: 'var(--bs-fg-2)',
    },
    actions: {
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '0.75rem',
    },
    getStartedButton: {
        color: vars.secondary,
        backgroundColor: 'var(--docs-side-active-bg)',
        borderColor: 'var(--docs-side-active-border)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderRadius: '0.45rem',
        fontWeight: '500',
        ':hover': {
            color: vars.secondary,
            backgroundColor: 'var(--docs-side-active-bg)',
            borderColor: 'var(--docs-side-active-border)',
            filter: 'brightness(1.08)',
        },
        ':focus-visible': {
            outline: 'var(--bs-focus-ring)',
            outlineOffset: '2px',
        },
    },
    section: {
        marginBottom: '2.5rem',
    },
    sectionTitle: {
        marginBottom: '0.75rem',
        fontWeight: '700',
        letterSpacing: '-0.01em',
    },
    sectionLead: {
        maxWidth: '760px',
        color: 'var(--bs-fg-2)',
        lineHeight: '1.65',
    },
    codeWrap: {
        margin: '1rem 0',
    },
    note: {
        margin: '0.75rem 0 0',
        fontSize: '0.9rem',
        color: 'var(--bs-fg-3)',
    },
};

export default styles;
