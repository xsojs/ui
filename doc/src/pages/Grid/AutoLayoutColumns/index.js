import com from '@xso/com';

import EqualWidth from "./EqualWidth";
import SettingOneColumnWidth from "./SettingOneColumnWidth";
import VariableWidthContent from "./VariableWidthContent";

function AutoLayoutColumns() {
    this.view(() => [
        { h3: { _: 'Auto-layout columns' } },
        { p: { _: 'Use responsive props on Col to size columns without a fixed base class. Omit sizing props and Col shares the remaining width.' } },
        { [EqualWidth]: {} },
        { [SettingOneColumnWidth]: {} },
        { [VariableWidthContent]: {} },
    ]);
}

export default com(AutoLayoutColumns);
