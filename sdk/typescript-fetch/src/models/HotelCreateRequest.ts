import { mapValues } from '../runtime';
import type { Address } from './Address';
import {
    AddressFromJSON,
    AddressFromJSONTyped,
    AddressToJSON,
    AddressToJSONTyped,
} from './Address';

export interface HotelCreateRequest {

    name: string;

    description?: string;

    starRating: number;

    address: Address;

    phone?: string;

    email: string;

    amenities?: Array<string>;

    checkInTime?: string;

    checkOutTime?: string;
}

export function instanceOfHotelCreateRequest(value: object): value is HotelCreateRequest {
    if (!('name' in value) || value['name'] === undefined) return false;
    if (!('starRating' in value) || value['starRating'] === undefined) return false;
    if (!('address' in value) || value['address'] === undefined) return false;
    if (!('email' in value) || value['email'] === undefined) return false;
    return true;
}

export function HotelCreateRequestFromJSON(json: any): HotelCreateRequest {
    return HotelCreateRequestFromJSONTyped(json, false);
}

export function HotelCreateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): HotelCreateRequest {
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
        'checkInTime': json['checkInTime'] == null ? undefined : json['checkInTime'],
        'checkOutTime': json['checkOutTime'] == null ? undefined : json['checkOutTime'],
    };
}

export function HotelCreateRequestToJSON(json: any): HotelCreateRequest {
    return HotelCreateRequestToJSONTyped(json, false);
}

export function HotelCreateRequestToJSONTyped(value?: HotelCreateRequest | null, ignoreDiscriminator: boolean = false): any {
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
