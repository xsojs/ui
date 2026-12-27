import com from '@xso/com';

import Example from "./Example";
import Select from "./Select";
import Sizing from "./Sizing";
import FormText from "./FormText";
import States from "./States";
import Types from "./Types";
import Css from "./Css";

function FormControlPage() {
    this.view(() => [
        { h1: { _: 'Form control' } },
        { p: { _: 'Use Input, Select, Field, and Label to style textual inputs, textareas, and selects with Bootstrap 6 form controls.' } },
        { [Example]: {} },
        { [Select]: {} },
        { [Sizing]: {} },
        { [FormText]: {} },
        { [States]: {} },
        { [Types]: {} },
        { [Css]: {} },
    ]);
}

export default com(FormControlPage);
