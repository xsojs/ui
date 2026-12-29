import vars from "../../../styles/vars.js";

const styles = {
    intro: {
        padding: '1.5rem 0 2rem',
        marginBottom: '2rem',
        borderBottom: '1px solid var(--bs-border-color)',
    },
    title: {
        fontSize: 'clamp(2rem, 4vw, 3rem)',
        fontWeight: '800',
        letterSpacing: '-0.03em',
        marginBottom: '0.75rem',
    },
    lead: {
        maxWidth: '760px',
        margin: '0',
        fontSize: '1.08rem',
        lineHeight: '1.65',
        color: 'var(--bs-fg-2)',
    },
    section: {
        marginBottom: '2.5rem',
    },
    sectionTitle: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.55rem',
        marginBottom: '0.35rem',
        fontWeight: '700',
        letterSpacing: '-0.01em',
    },
    sectionIcon: {
        width: '1rem',
        height: '1rem',
        flexShrink: '0',
        color: vars.tertiary,
        opacity: '0.9',
    },
    sectionLead: {
        marginBottom: '1.25rem',
        color: 'var(--bs-fg-2)',
        lineHeight: '1.6',
    },
    item: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
        gap: '0.6rem',
        width: '100%',
        padding: '0.45rem 0.65rem',
        color: 'var(--docs-item-text)',
        backgroundColor: 'transparent',
        fontSize: '0.875rem',
        fontWeight: '400',
        lineHeight: '1.35',
        textAlign: 'left',
        textDecoration: 'none',
        border: '1px solid transparent',
        borderRadius: '0.45rem',
        transition: 'background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease',
        ':hover': {
            color: 'var(--docs-item-hover-fg)',
            backgroundColor: 'var(--docs-item-hover-bg)',
            borderColor: 'var(--docs-item-hover-border)',
        },
        ':hover .itemBullet': {
            backgroundColor: 'var(--docs-item-hover-fg)',
        },
        ':focus-visible': {
            outline: 'var(--bs-focus-ring)',
            outlineOffset: '2px',
        },
    },
    itemBullet: {
        width: '0.38rem',
        height: '0.38rem',
        flexShrink: '0',
        borderRadius: '50%',
        backgroundColor: 'var(--docs-item-bullet)',
        transition: 'background-color 0.15s ease',
    },
    itemLabel: {
        display: 'block',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
    },
};

export default styles;
