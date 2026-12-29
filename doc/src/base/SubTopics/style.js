import vars from "../../styles/vars.js";

const style = {
    container: {
        position: "fixed",
        top: vars.header.height,
        right: "0",
        width: vars.aside.width,
        height: `calc(100vh - ${vars.header.height})`,
        overflowY: "auto",
        padding: "1rem 0.75rem 1.5rem",
        background: "var(--docs-side-bg)",
        borderLeft: "1px solid var(--docs-side-border)",
        boxShadow: "var(--docs-side-shadow-end)",
        transition: "background 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease",
        textAlign: "left",
        '@media only screen and (max-width: 1023.98px)': {
            display: 'none',
        },
    },
    nav: {
        "> li": {
            width: "100%",
            display: "flex",
            justifyContent: "flex-start",
        },
    },
    title: {
        display: "flex",
        alignItems: "center",
        gap: "0.55rem",
        margin: "0.2rem 0 0.75rem",
        padding: "0 0.55rem",
        color: "var(--docs-side-category)",
        fontSize: "0.7rem",
        fontWeight: "700",
        letterSpacing: "0.12em",
        textTransform: "uppercase",
    },
    titleIcon: {
        width: "1rem",
        height: "1rem",
        flexShrink: "0",
        color: vars.tertiary,
        opacity: "0.9",
    },
    titleLabel: {
        lineHeight: "1",
    },
    link: {
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        gap: "0.6rem",
        width: "100%",
        padding: "0.4rem 0.65rem",
        color: "var(--docs-side-sub-text)",
        fontSize: "0.82rem",
        fontWeight: "400",
        lineHeight: "1.35",
        textAlign: "left",
        textDecoration: "none",
        border: "1px solid transparent",
        borderRadius: "0.45rem",
        transition: "background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease",
        ":hover": {
            color: vars.secondary,
            backgroundColor: "var(--docs-side-hover-bg)",
            borderColor: "var(--docs-side-hover-border)",
        },
        ".active": {
            color: vars.secondary,
            backgroundColor: "var(--docs-side-active-bg)",
            borderColor: "var(--docs-side-active-border)",
            fontWeight: "500",
        },
    },
    linkBullet: {
        width: "0.38rem",
        height: "0.38rem",
        flexShrink: "0",
        borderRadius: "50%",
        backgroundColor: "var(--docs-side-bullet)",
        transition: "background-color 0.15s ease, box-shadow 0.15s ease",
    },
    linkBulletActive: {
        backgroundColor: "var(--docs-side-active-bullet)",
        boxShadow: "0 0 8px var(--docs-side-active-glow), 0 0 14px var(--docs-side-active-glow)",
    },
    linkLabel: {
        display: "block",
        textAlign: "left",
        overflowWrap: "anywhere",
    },
};

export default style;
