import com from "@xso/com";
import css from "@xso/css";

import { Code } from "@xso/ui";

import CodeBlock from "../../../components/CodeBlock/index.js";

import style from "../styles.js";

const cssLinks = `<link href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-MKn5NWVBEuQXJE7TSKSgPUmMiSCmVTfCsR+VSSeQpHnoyJQZZFn/kBn+Ht5jZDPQ" crossorigin="anonymous">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.2/font/bootstrap-icons.min.css">`;

function IncludeBootstrapCss() {
    this.view(() => [
        { section: { class: css(style.section), _: [
            { h3: { class: css(style.sectionTitle), _: 'Include Bootstrap CSS and Icons' } },
            { p: { class: css(style.sectionLead), _: [
                'Add Bootstrap’s main stylesheet and the Bootstrap Icons stylesheet to the ',
                { [Code]: { _: '<head>' } },
                ' of your ',
                { [Code]: { _: 'index.html' } },
                ', exactly as this documentation does.',
            ] } },
            { div: { class: css(style.codeWrap), _: { [CodeBlock]: {
                language: 'html',
                source: cssLinks,
            } } } },
            { p: { class: css(style.note), _: 'Use the CDN links above or point to self-hosted copies of the same files.' } },
        ] } },
    ]);
}

export default com(IncludeBootstrapCss);
