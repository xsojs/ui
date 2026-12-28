import com from '@xso/com';

import HowItWorks from "./HowItWorks";
import Example from "./Example";
import Brand from "./Brand";
import Nav from "./Nav";
import Forms from "./Forms";
import Text from "./Text";
import Dark from "./Dark";
import Translucent from "./Translucent";
import ColorSchemes from "./ColorSchemes";
import Containers from "./Containers";
import Placement from "./Placement";
import Responsive from "./Responsive";
import DrawerPlacement from "./DrawerPlacement";
import Toggler from "./Toggler";
import ExternalContent from "./ExternalContent";
import Accessibility from "./Accessibility";
import Css from "./Css";
import Usage from "./Usage";

function NavbarPage() {
    this.view(() => [
        { svg: {
            class: 'd-none',
            'aria-hidden': 'true',
            _: { symbol: {
                id: 'search',
                viewBox: '0 0 16 16',
                _: { path: { d: 'M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0' } },
            } },
        } },
        { h1: { _: 'Navbar' } },
        { p: { _: 'Use Navbar to build responsive navigation headers with branding, navigation links, menus, forms, text, drawers for mobile navigation, color modes, containers, and placement utilities.' } },
        { [HowItWorks]: {} },
        { [Example]: {} },
        { [Brand]: {} },
        { [Nav]: {} },
        { [Forms]: {} },
        { [Text]: {} },
        { [Dark]: {} },
        { [Translucent]: {} },
        { [ColorSchemes]: {} },
        { [Containers]: {} },
        { [Placement]: {} },
        { [Responsive]: {} },
        { [DrawerPlacement]: {} },
        { [Toggler]: {} },
        { [ExternalContent]: {} },
        { [Accessibility]: {} },
        { [Css]: {} },
        { [Usage]: {} },
    ]);
}

export default com(NavbarPage);
