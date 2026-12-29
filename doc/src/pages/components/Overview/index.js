import com from "@xso/com";
import css from "@xso/css";

import theme from "../../../styles/theme";
import categories from "../../../base/SideMenu/categories.js";
import Category from "./Category";
import style from "./styles.js";

const pageCategories = categories.filter((category) => category.title !== 'Getting started');

function Components() {
    this.view(() => [
        { div: { class: css(theme.frame), _: [
            { div: { class: css(style.intro), _: [
                { h1: { class: css(style.title), _: 'Components' } },
                { p: { class: css(style.lead), _: 'Browse every XSO UI category and component in one place. Each page documents the component’s props, examples, accessibility, and CSS behavior, so you can quickly find the right building block for your interface.' } },
            ] } },
            ...pageCategories.map((category) => ({ [Category]: { category } })),
        ] } },
    ]);
}

export default com(Components);
