import com from "@xso/com";
import css from "@xso/css";
import { navigateTo } from "@xso/router";
import { Button, Col, Icon, Row } from "@xso/ui";

import categoryIcons from "../../../../base/SideMenu/icons.js";

import style from "../styles.js";

const descriptions = {
    Layout: 'Responsive containers, grid, columns, and gutters built on Bootstrap 6.',
    Content: 'Typography, images, and tables for structuring and presenting content.',
    Forms: 'Inputs, selects, checks, ranges, input groups, floating labels, layout, and validation.',
    Components: 'Interactive and visual components with XSO props and built-in Bootstrap plugins.',
};

function Category({ category }) {
    this.view(() => [
        { section: { class: css(style.section), _: [
            { h3: { class: css(style.sectionTitle), _: [
                { [Icon]: {
                    class: css(style.sectionIcon),
                    _: categoryIcons[category.icon],
                } },
                { span: { _: category.title } },
            ] } },
            { p: { class: css(style.sectionLead), _: descriptions[category.title] || '' } },
            { [Row]: { class: 'g-2', _: category.items.map((item) => ({
                [Col]: { span: 12, sm: 6, md: 4, lg: 3, _: {
                    [Button]: {
                        tag: 'a',
                        href: item.href,
                        role: 'link',
                        mode: 'base',
                        class: css(style.item),
                        onClick: (event) => {
                            event.preventDefault();
                            window.scrollTo({ top: 0, left: 0 });
                            navigateTo(item.href);
                        },
                        _: [
                            { span: { class: css(style.itemBullet) } },
                            { span: { class: css(style.itemLabel), _: item.label } },
                        ],
                    },
                } },
            })) } },
        ] } },
    ]);
}

export default com(Category);
