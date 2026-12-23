import { mapValues } from '../runtime';

export interface Address {

    street: string;

    city: string;

    country: string;

    postalCode?: string;
}

export function instanceOfAddress(value: object): value is Address {
    if (!('street' in value) || value['street'] === undefined) return false;
    if (!('city' in value) || value['city'] === undefined) return false;
    if (!('country' in value) || value['country'] === undefined) return false;
    return true;
}

export function AddressFromJSON(json: any): Address {
    return AddressFromJSONTyped(json, false);
}

export function AddressFromJSONTyped(json: any, ignoreDiscriminator: boolean): Address {
    if (json == null) {
        return json;
    }
    return {

        'street': json['street'],
        'city': json['city'],
        'country': json['country'],
        'postalCode': json['postalCode'] == null ? undefined : json['postalCode'],
    };
}

export function AddressToJSON(json: any): Address {
    return AddressToJSONTyped(json, false);
}

export function AddressToJSONTyped(value?: Address | null, ignoreDiscriminator: boolean = false): any {
    if (value == null) {
        return value;
    }

    return {

        'street': value['street'],
        'city': value['city'],
        'country': value['country'],
        'postalCode': value['postalCode'],
    };
}
