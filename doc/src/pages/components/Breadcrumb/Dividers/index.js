import com from '@xso/com';

import DefaultDivider from "./DefaultDivider";
import SvgDividers from "./SvgDividers";
import TextDividers from "./TextDividers";
import CustomDividers from "./CustomDividers";

function Dividers() {
    this.view(() => [
        { h3: { _: 'Dividers' } },
        { p: { _: 'Add Breadcrumb.Divider elements between items. Leave a divider empty to render the default chevron, or place custom content inside to override it.' } },
        { [DefaultDivider]: {} },
        { [SvgDividers]: {} },
        { [TextDividers]: {} },
        { [CustomDividers]: {} },
    ]);
}

export default com(Dividers);
