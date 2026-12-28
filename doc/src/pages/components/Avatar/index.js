import com from '@xso/com';

import Image from "./Image";
import Initials from "./Initials";
import Sizes from "./Sizes";
import Status from "./Status";
import Stack from "./Stack";
import Css from "./Css";

function AvatarPage() {
    this.view(() => [
        { h1: { _: 'Avatar' } },
        { p: { _: 'Use Avatar to represent users or entities with images, initials, status indicators, sizes, and avatar stacks.' } },
        { h3: { _: 'Examples' } },
        { [Image]: {} },
        { [Initials]: {} },
        { [Sizes]: {} },
        { [Status]: {} },
        { [Stack]: {} },
        { [Css]: {} },
    ]);
}

export default com(AvatarPage);
