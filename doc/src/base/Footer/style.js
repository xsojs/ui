import vars from "../../styles/vars.js";

const style = {
    footer: {
        marginTop: `10px`,
        padding: `10px`,
        marginLeft: vars.aside.width,
        marginRight: vars.aside.width,
        ...vars.footer,
        '@media only screen and (max-width: 1023.98px)': {
            marginRight: '0',
        },
        '@media only screen and (max-width: 767.98px)': {
            marginLeft: '0',
        },
    }
}

export default style;