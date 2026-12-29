import com from "@xso/com";
import css from "@xso/css";

import theme from "../../styles/theme";
import Hero from "./Hero";
import InstallWithBun from "./InstallWithBun";
import IncludeBootstrapCss from "./IncludeBootstrapCss";
import FirstComponent from "./FirstComponent";

function Home() {
    this.view(() => [
        { div: {
            class: css(theme.frame),
            _: [
                { [Hero]: {} },
                { [InstallWithBun]: {} },
                { [IncludeBootstrapCss]: {} },
                { [FirstComponent]: {} },
            ],
        } },
    ]);
}

export default com(Home);
