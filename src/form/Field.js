import com from "@xso/com";

import baseProps from "../utils/baseProps";
import generateID from "../utils/generateID";
import {isArray, isObject, isString} from "@xso/utils";
import Label from "./Label";
import Text from "./Text";
import gridSupport from "../utils/gridSupport";
import Checkbox from "./Checkbox";
import Radio from "./Radio";
import Switch from "./Switch";

const Field = com(function Field(props) {
    const {
        id = 'form_field_'+ generateID(),
        row = null,
        label, input, text, feedback,
    } = props;
    let labelProps = {};
    let textProps = {};
    if (!input) {
        throw new Error('The input must be defined.');
    }
    const inputProps = com.props(input);
    let isCheck = ['checkbox', 'radio'].includes(inputProps.type) || inputProps.switch === true;
    if (!isCheck) {
        for (const type of [Checkbox, Radio, Switch]) {
            try {
                if (com.isSameType(input, type)) {
                    isCheck = true;
                    break;
                }
            } catch (e) {
                // Raw element input instead of a component.
            }
        }
    }
    if (label) {
        if (isString(label)) {
            labelProps._ = label;
        } else if (isObject(label)) {
            labelProps = {...label};
        }
        labelProps.for = id;
        if (isCheck) {
            labelProps.check = true;
        }
    }
    const {col} = com.props(input);
    com.props(input, {id});
    if (text) {
        const textId = 'form_field_text_'+ generateID();
        com.props(input, {ariaDescribedBy: textId});
        if (isString(text)) {
            textProps._ = text;
        } else if (isObject(text)) {
            textProps = {...text};
        }
        textProps.id = textId;
        if (isCheck && !textProps.tag) {
            textProps.tag = 'small';
        }
    }
    this.view(()=> {
        const fieldLabel = label ? { [Label]: { ...labelProps } } : null;
        const fieldText = text ? { [Text]: { ...textProps } } : null;
        let fieldFeedback = feedback;
        if (isString(feedback)) {
            fieldFeedback = { div: { class: 'invalid-feedback', _: feedback } };
        } else if (isArray(feedback)) {
            fieldFeedback = feedback;
        }
        if (row || col) {
            const view = [];
            const fieldView = [];
            if (label && !gridSupport.check(label)) {
                fieldView.push(fieldLabel);
            }
            fieldView.push(input);
            if (text && !gridSupport.check(text)) {
                fieldView.push(fieldText);
            }
            if (gridSupport.hasRow(props) && (!gridSupport.hasRow(label) || !gridSupport.hasRow(text))) {
                if (gridSupport.hasRow(label)) {
                    view.push(fieldLabel);
                }
                view.push(gridSupport({row}, [
                    !gridSupport.hasRow(label) && gridSupport.hasCol(label) ? fieldLabel : null,
                    gridSupport({col}, input),
                    !gridSupport.hasRow(text) && gridSupport.hasCol(text) ? fieldText : null,
                ]));
                if (gridSupport.hasRow(text)) {
                    view.push(fieldText);
                }
                if (fieldFeedback) {
                    view.push(fieldFeedback);
                }
                return view;
            }
            if (gridSupport.check(label)) {
                view.push(fieldLabel);
            }
            view.push(gridSupport(props, fieldView));
            if (gridSupport.check(text)) {
                view.push(fieldText);
            }
            if (fieldFeedback) {
                view.push(fieldFeedback);
            }
            return view;
        }
        let children;
        if (isCheck) {
            const content = (fieldLabel && fieldText)
                ? { div: { class: 'form-field-content', _: [fieldLabel, fieldText] } }
                : fieldLabel;
            children = [input, content, fieldFeedback];
        } else {
            children = [fieldLabel, input, fieldText, fieldFeedback];
        }
        return [
            { div: {
                ...baseProps({ ...props, id: null }, { class: 'form-field' }),
                _: children
            } }
        ];
    });
});

export default Field;
