import theme from "../../styles/theme";
import vars from "../../styles/vars";

const style = {
    main: {
        ...theme.page,
        paddingTop: `calc(${vars.header.height} + 10px)`,
        paddingLeft: `calc(${vars.aside.width} + 10px)`,
        paddingRight: `calc(${vars.aside.width} + 10px)`,
        minHeight: `100vh`,
        '@media only screen and (max-width: 1023.98px)': {
            paddingRight: '20px',
        },
        '@media only screen and (max-width: 767.98px)': {
            paddingLeft: '20px',
            paddingRight: '20px',
        },
    }
};

export default style;