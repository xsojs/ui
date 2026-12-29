import com from '@xso/com';

import Example from "./Example";
import Sizing from "./Sizing";
import ProgrammedInteraction from "./ProgrammedInteraction";

function SelectPage() {
    this.view(() => [
        { h1: { _: 'Select' } },
        { p: { _: 'Use Select with Option to render Bootstrap 6 select controls. In Bootstrap 6, selects are styled with .form-control.' } },
        { [Example]: {} },
        { [Sizing]: {} },
        { [ProgrammedInteraction]: {} },
    ]);
}

export default com(SelectPage);
