import com from '@xso/com';

import HowItWorks from "./HowItWorks";
import Basic from "./Basic";
import Active from "./Active";
import LinksAndButtons from "./LinksAndButtons";
import Flush from "./Flush";
import Numbered from "./Numbered";
import Horizontal from "./Horizontal";
import Variants from "./Variants";
import WithBadges from "./WithBadges";
import CustomContent from "./CustomContent";
import CheckboxesRadios from "./CheckboxesRadios";
import Accessibility from "./Accessibility";
import Css from "./Css";
import Usage from "./Usage";

function ListGroupPage() {
    this.view(() => [
        { h1: { _: 'List group' } },
        { p: { _: 'Use ListGroup and ListGroup.Item to display a series of content with active and disabled states, flush and numbered layouts, horizontal variants, contextual themes, badges, custom content, and form controls.' } },
        { [HowItWorks]: {} },
        { [Basic]: {} },
        { [Active]: {} },
        { [LinksAndButtons]: {} },
        { [Flush]: {} },
        { [Numbered]: {} },
        { [Horizontal]: {} },
        { [Variants]: {} },
        { [WithBadges]: {} },
        { [CustomContent]: {} },
        { [CheckboxesRadios]: {} },
        { [Accessibility]: {} },
        { [Css]: {} },
        { [Usage]: {} },
    ]);
}

export default com(ListGroupPage);
