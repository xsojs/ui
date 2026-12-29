import com from "@xso/com";
import css from "@xso/css";

import CodeBlock from "../../../components/CodeBlock/index.js";

import style from "../styles.js";

const componentCode = `import com from "@xso/com";
import { Button, Container } from "@xso/ui";

function App() {
    this.view(() => [
        { [Container]: {
            class: "py-5 text-center",
            _: { [Button]: {
                mode: "solid",
                theme: "primary",
                _: "Hello XSO UI",
            } },
        } },
    ]);
}

com.create(document.querySelector("#app"), App);`;

function FirstComponent() {
    this.view(() => [
        { section: { class: css(style.section), _: [
            { h3: { class: css(style.sectionTitle), _: 'Create your first component' } },
            { p: { class: css(style.sectionLead), _: 'Import XSO and @xso/ui, then define a component with this.view(). Components are reactive plain JavaScript functions with no compilation step required.' } },
            { div: { class: css(style.codeWrap), _: { [CodeBlock]: {
                language: 'javascript',
                source: componentCode,
            } } } },
        ] } },
    ]);
}

export default com(FirstComponent);
