import com from '@xso/com';

import Example from "./Example";
import Variants from "./Variants";
import Small from "./Small";
import Flush from "./Flush";
import Gap from "./Gap";
import AlwaysOpen from "./AlwaysOpen";
import ExpandCollapse from "./ExpandCollapse";
import Nested from "./Nested";
import Accessibility from "./Accessibility";
import Css from "./Css";
import Customize from "./Customize";

function AccordionPage() {
    this.view(() => [
        { h1: { _: 'Accordion' } },
        { p: { _: 'Use Accordion, Accordion.Item, Accordion.Header, and Accordion.Body to build vertically collapsing sections with native details and summary elements.' } },
        { [Example]: {} },
        { [Variants]: {} },
        { [Small]: {} },
        { [Flush]: {} },
        { [Gap]: {} },
        { [AlwaysOpen]: {} },
        { [ExpandCollapse]: {} },
        { [Nested]: {} },
        { [Accessibility]: {} },
        { [Css]: {} },
        { [Customize]: {} },
    ]);
}

export default com(AccordionPage);
