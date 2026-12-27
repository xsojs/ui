import com from '@xso/com';

import Example from "./Example";
import Dividers from "./Dividers";
import Accessibility from "./Accessibility";
import Css from "./Css";

function BreadcrumbPage() {
    this.view(() => [
        { h1: { _: 'Breadcrumb' } },
        { p: { _: 'Use Breadcrumb to show the current page’s location in a navigation hierarchy. Compose it with Breadcrumb.Item, Breadcrumb.Link, and Breadcrumb.Divider.' } },
        { [Example]: {} },
        { [Dividers]: {} },
        { [Accessibility]: {} },
        { [Css]: {} },
    ]);
}

export default com(BreadcrumbPage);
