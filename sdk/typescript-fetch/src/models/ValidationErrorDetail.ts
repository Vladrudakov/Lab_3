import { mapValues } from '../runtime';

export interface ValidationErrorDetail {

    field: string;

    message: string;
}

export function instanceOfValidationErrorDetail(value: object): value is ValidationErrorDetail {
    if (!('field' in value) || value['field'] === undefined) return false;
    if (!('message' in value) || value['message'] === undefined) return false;
    return true;
}

export function ValidationErrorDetailFromJSON(json: any): ValidationErrorDetail {
    return ValidationErrorDetailFromJSONTyped(json, false);
}

export function ValidationErrorDetailFromJSONTyped(json: any, ignoreDiscriminator: boolean): ValidationErrorDetail {
    if (json == null) {
        return json;
    }
    return {

        'field': json['field'],
        'message': json['message'],
    };
}

export function ValidationErrorDetailToJSON(json: any): ValidationErrorDetail {
    return ValidationErrorDetailToJSONTyped(json, false);
}

export function ValidationErrorDetailToJSONTyped(value?: ValidationErrorDetail | null, ignoreDiscriminator: boolean = false): any {
    if (value == null) {
        return value;
    }

    return {

        'field': value['field'],
        'message': value['message'],
    };
}
