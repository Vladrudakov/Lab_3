import { mapValues, parseDate, parseDateTime, serializeDate, serializeDateTime } from '../runtime';
import type { RoomStatus } from './RoomStatus';
import {
    RoomStatusFromJSON,
    RoomStatusFromJSONTyped,
    RoomStatusToJSON,
    RoomStatusToJSONTyped,
} from './RoomStatus';
import type { RoomType } from './RoomType';
import {
    RoomTypeFromJSON,
    RoomTypeFromJSONTyped,
    RoomTypeToJSON,
    RoomTypeToJSONTyped,
} from './RoomType';

export interface Room {

    readonly id: string;

    readonly hotelId: string;

    roomNumber: string;

    floor: number;

    roomType: RoomType;

    pricePerNight: number;

    currency: string;

    capacity: number;

    areaSqm?: number;

    status: RoomStatus;

    amenities?: Array<string>;

    description?: string;

    readonly createdAt: Date;

    readonly updatedAt: Date;
}

export function instanceOfRoom(value: object): value is Room {
    if (!('id' in value) || value['id'] === undefined) return false;
    if (!('hotelId' in value) || value['hotelId'] === undefined) return false;
    if (!('roomNumber' in value) || value['roomNumber'] === undefined) return false;
    if (!('floor' in value) || value['floor'] === undefined) return false;
    if (!('roomType' in value) || value['roomType'] === undefined) return false;
    if (!('pricePerNight' in value) || value['pricePerNight'] === undefined) return false;
    if (!('currency' in value) || value['currency'] === undefined) return false;
    if (!('capacity' in value) || value['capacity'] === undefined) return false;
    if (!('status' in value) || value['status'] === undefined) return false;
    if (!('createdAt' in value) || value['createdAt'] === undefined) return false;
    if (!('updatedAt' in value) || value['updatedAt'] === undefined) return false;
    return true;
}

export function RoomFromJSON(json: any): Room {
    return RoomFromJSONTyped(json, false);
}

export function RoomFromJSONTyped(json: any, ignoreDiscriminator: boolean): Room {
    if (json == null) {
        return json;
    }
    return {

        'id': json['id'],
        'hotelId': json['hotelId'],
        'roomNumber': json['roomNumber'],
        'floor': json['floor'],
        'roomType': RoomTypeFromJSON(json['roomType']),
        'pricePerNight': json['pricePerNight'],
        'currency': json['currency'],
        'capacity': json['capacity'],
        'areaSqm': json['areaSqm'] == null ? undefined : json['areaSqm'],
        'status': RoomStatusFromJSON(json['status']),
        'amenities': json['amenities'] == null ? undefined : json['amenities'],
        'description': json['description'] == null ? undefined : json['description'],
        'createdAt': (json['createdAt'] == null ? json['createdAt'] : parseDateTime(json['createdAt'])),
        'updatedAt': (json['updatedAt'] == null ? json['updatedAt'] : parseDateTime(json['updatedAt'])),
    };
}

export function RoomToJSON(json: any): Room {
    return RoomToJSONTyped(json, false);
}

export function RoomToJSONTyped(value?: Omit<Room, 'id'|'hotelId'|'createdAt'|'updatedAt'> | null, ignoreDiscriminator: boolean = false): any {
    if (value == null) {
        return value;
    }

    return {

        'roomNumber': value['roomNumber'],
        'floor': value['floor'],
        'roomType': RoomTypeToJSON(value['roomType']),
        'pricePerNight': value['pricePerNight'],
        'currency': value['currency'],
        'capacity': value['capacity'],
        'areaSqm': value['areaSqm'],
        'status': RoomStatusToJSON(value['status']),
        'amenities': value['amenities'],
        'description': value['description'],
    };
}
