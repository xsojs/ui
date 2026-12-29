import com from "@xso/com";
import css from "@xso/css";

import theme from "../../styles/theme";

function Home() {
    this.view(() => [
        { div: { // main
            class: css(theme.frame),
            _: [ ]
        } } // div.main
    ]);
}

export default com(Home);
