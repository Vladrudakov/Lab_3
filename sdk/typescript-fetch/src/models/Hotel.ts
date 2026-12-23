import { mapValues, parseDate, parseDateTime, serializeDate, serializeDateTime } from '../runtime';
import type { Address } from './Address';
import {
    AddressFromJSON,
    AddressFromJSONTyped,
    AddressToJSON,
    AddressToJSONTyped,
} from './Address';

export interface Hotel {

    readonly id: string;

    name: string;

    description?: string;

    starRating: number;

    address: Address;

    phone?: string;

    email: string;

    amenities?: Array<string>;

    checkInTime: string;

    checkOutTime: string;

    readonly totalRooms: number;

    readonly createdAt: Date;

    readonly updatedAt: Date;
}

export function instanceOfHotel(value: object): value is Hotel {
    if (!('id' in value) || value['id'] === undefined) return false;
    if (!('name' in value) || value['name'] === undefined) return false;
    if (!('starRating' in value) || value['starRating'] === undefined) return false;
    if (!('address' in value) || value['address'] === undefined) return false;
    if (!('email' in value) || value['email'] === undefined) return false;
    if (!('checkInTime' in value) || value['checkInTime'] === undefined) return false;
    if (!('checkOutTime' in value) || value['checkOutTime'] === undefined) return false;
    if (!('totalRooms' in value) || value['totalRooms'] === undefined) return false;
    if (!('createdAt' in value) || value['createdAt'] === undefined) return false;
    if (!('updatedAt' in value) || value['updatedAt'] === undefined) return false;
    return true;
}

export function HotelFromJSON(json: any): Hotel {
    return HotelFromJSONTyped(json, false);
}

export function HotelFromJSONTyped(json: any, ignoreDiscriminator: boolean): Hotel {
    if (json == null) {
        return json;
    }
    return {

        'id': json['id'],
        'name': json['name'],
        'description': json['description'] == null ? undefined : json['description'],
        'starRating': json['starRating'],
        'address': AddressFromJSON(json['address']),
        'phone': json['phone'] == null ? undefined : json['phone'],
        'email': json['email'],
        'amenities': json['amenities'] == null ? undefined : json['amenities'],
        'checkInTime': json['checkInTime'],
        'checkOutTime': json['checkOutTime'],
        'totalRooms': json['totalRooms'],
        'createdAt': (json['createdAt'] == null ? json['createdAt'] : parseDateTime(json['createdAt'])),
        'updatedAt': (json['updatedAt'] == null ? json['updatedAt'] : parseDateTime(json['updatedAt'])),
    };
}

export function HotelToJSON(json: any): Hotel {
    return HotelToJSONTyped(json, false);
}

export function HotelToJSONTyped(value?: Omit<Hotel, 'id'|'totalRooms'|'createdAt'|'updatedAt'> | null, ignoreDiscriminator: boolean = false): any {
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
