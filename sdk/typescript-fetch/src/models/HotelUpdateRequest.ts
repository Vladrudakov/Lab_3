import { mapValues } from '../runtime';
import type { Address } from './Address';
import {
    AddressFromJSON,
    AddressFromJSONTyped,
    AddressToJSON,
    AddressToJSONTyped,
} from './Address';

export interface HotelUpdateRequest {

    name: string;

    description?: string;

    starRating: number;

    address: Address;

    phone?: string;

    email: string;

    amenities?: Array<string>;

    checkInTime: string;

    checkOutTime: string;
}

export function instanceOfHotelUpdateRequest(value: object): value is HotelUpdateRequest {
    if (!('name' in value) || value['name'] === undefined) return false;
    if (!('starRating' in value) || value['starRating'] === undefined) return false;
    if (!('address' in value) || value['address'] === undefined) return false;
    if (!('email' in value) || value['email'] === undefined) return false;
    if (!('checkInTime' in value) || value['checkInTime'] === undefined) return false;
    if (!('checkOutTime' in value) || value['checkOutTime'] === undefined) return false;
    return true;
}

export function HotelUpdateRequestFromJSON(json: any): HotelUpdateRequest {
    return HotelUpdateRequestFromJSONTyped(json, false);
}

export function HotelUpdateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): HotelUpdateRequest {
    if (json == null) {
        return json;
    }
    return {

        'name': json['name'],
        'description': json['description'] == null ? undefined : json['description'],
        'starRating': json['starRating'],
        'address': AddressFromJSON(json['address']),
        'phone': json['phone'] == null ? undefined : json['phone'],
        'email': json['email'],
        'amenities': json['amenities'] == null ? undefined : json['amenities'],
        'checkInTime': json['checkInTime'],
        'checkOutTime': json['checkOutTime'],
    };
}

export function HotelUpdateRequestToJSON(json: any): HotelUpdateRequest {
    return HotelUpdateRequestToJSONTyped(json, false);
}

export function HotelUpdateRequestToJSONTyped(value?: HotelUpdateRequest | null, ignoreDiscriminator: boolean = false): any {
    if (value == null) {
        return value;
    }

    return {

        'name': value['name'],
        'description': value['description'],
        'starRating': value['starRating'],
        'address': AddressToJSON(value['address']),
        'phone': value['phone'],
        'email': value['email'],
        'amenities': value['amenities'],
        'checkInTime': value['checkInTime'],
        'checkOutTime': value['checkOutTime'],
    };
}
