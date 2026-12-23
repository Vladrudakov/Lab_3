import { mapValues } from '../runtime';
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

export interface RoomUpdateRequest {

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
}

export function instanceOfRoomUpdateRequest(value: object): value is RoomUpdateRequest {
    if (!('roomNumber' in value) || value['roomNumber'] === undefined) return false;
    if (!('floor' in value) || value['floor'] === undefined) return false;
    if (!('roomType' in value) || value['roomType'] === undefined) return false;
    if (!('pricePerNight' in value) || value['pricePerNight'] === undefined) return false;
    if (!('currency' in value) || value['currency'] === undefined) return false;
    if (!('capacity' in value) || value['capacity'] === undefined) return false;
    if (!('status' in value) || value['status'] === undefined) return false;
    return true;
}

export function RoomUpdateRequestFromJSON(json: any): RoomUpdateRequest {
    return RoomUpdateRequestFromJSONTyped(json, false);
}

export function RoomUpdateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): RoomUpdateRequest {
    if (json == null) {
        return json;
    }
    return {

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
    };
}

export function RoomUpdateRequestToJSON(json: any): RoomUpdateRequest {
    return RoomUpdateRequestToJSONTyped(json, false);
}

export function RoomUpdateRequestToJSONTyped(value?: RoomUpdateRequest | null, ignoreDiscriminator: boolean = false): any {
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
