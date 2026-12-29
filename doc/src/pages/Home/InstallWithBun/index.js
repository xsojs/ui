import com from "@xso/com";
import css from "@xso/css";

import CodeBlock from "../../../components/CodeBlock/index.js";

import style from "../styles.js";

const installCode = 'bun add @xso/ui @xso/com @xso/css @xso/utils bootstrap';

function InstallWithBun() {
    this.view(() => [
        { section: { class: css(style.section), _: [
            { h3: { id: 'install-bun', class: css(style.sectionTitle), _: 'Install with Bun' } },
            { p: { class: css(style.sectionLead), _: 'Add XSO UI, its XSO runtime packages, and Bootstrap to your project with Bun. Run this command in your project root.' } },
            { div: { class: css(style.codeWrap), _: { [CodeBlock]: {
                language: 'bash',
                source: installCode,
            } } } },
            { p: { class: css(style.note), _: 'Bootstrap provides the base CSS and JavaScript plugins used by XSO UI components.' } },
        ] } },
    ]);
}

export default com(InstallWithBun);
