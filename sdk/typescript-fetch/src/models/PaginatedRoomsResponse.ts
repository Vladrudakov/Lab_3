import { mapValues } from '../runtime';
import type { PaginationMeta } from './PaginationMeta';
import {
    PaginationMetaFromJSON,
    PaginationMetaFromJSONTyped,
    PaginationMetaToJSON,
    PaginationMetaToJSONTyped,
} from './PaginationMeta';
import type { Room } from './Room';
import {
    RoomFromJSON,
    RoomFromJSONTyped,
    RoomToJSON,
    RoomToJSONTyped,
} from './Room';

export interface PaginatedRoomsResponse {

    data: Array<Room>;

    meta: PaginationMeta;
}

export function instanceOfPaginatedRoomsResponse(value: object): value is PaginatedRoomsResponse {
    if (!('data' in value) || value['data'] === undefined) return false;
    if (!('meta' in value) || value['meta'] === undefined) return false;
    return true;
}

export function PaginatedRoomsResponseFromJSON(json: any): PaginatedRoomsResponse {
    return PaginatedRoomsResponseFromJSONTyped(json, false);
}

export function PaginatedRoomsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): PaginatedRoomsResponse {
    if (json == null) {
        return json;
    }
    return {

        'data': ((json['data'] as Array<any>).map(RoomFromJSON)),
        'meta': PaginationMetaFromJSON(json['meta']),
    };
}

export function PaginatedRoomsResponseToJSON(json: any): PaginatedRoomsResponse {
    return PaginatedRoomsResponseToJSONTyped(json, false);
}

export function PaginatedRoomsResponseToJSONTyped(value?: PaginatedRoomsResponse | null, ignoreDiscriminator: boolean = false): any {
    if (value == null) {
        return value;
    }

    return {

        'data': ((value['data'] as Array<any>).map(RoomToJSON)),
        'meta': PaginationMetaToJSON(value['meta']),
    };
}
