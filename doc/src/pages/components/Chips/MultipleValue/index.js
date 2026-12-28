import com from '@xso/com';

function MultipleValue() {
    this.view(() => [
        { h3: { id: 'multiple-value-inputs', _: 'Multiple-value inputs' } },
        { p: { _: 'For selectable options and free-entry values, use the Combobox multiple mode. It renders chips beside an editable input and provides the same chip styling. Chips handle the visual treatment while Combobox owns keyboard behavior, removal, and form submission.' } },
    ]);
}

export default com(MultipleValue);
