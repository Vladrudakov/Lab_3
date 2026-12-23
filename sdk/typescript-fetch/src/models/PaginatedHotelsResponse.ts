import { mapValues } from '../runtime';
import type { PaginationMeta } from './PaginationMeta';
import {
    PaginationMetaFromJSON,
    PaginationMetaFromJSONTyped,
    PaginationMetaToJSON,
    PaginationMetaToJSONTyped,
} from './PaginationMeta';
import type { Hotel } from './Hotel';
import {
    HotelFromJSON,
    HotelFromJSONTyped,
    HotelToJSON,
    HotelToJSONTyped,
} from './Hotel';

export interface PaginatedHotelsResponse {

    data: Array<Hotel>;

    meta: PaginationMeta;
}

export function instanceOfPaginatedHotelsResponse(value: object): value is PaginatedHotelsResponse {
    if (!('data' in value) || value['data'] === undefined) return false;
    if (!('meta' in value) || value['meta'] === undefined) return false;
    return true;
}

export function PaginatedHotelsResponseFromJSON(json: any): PaginatedHotelsResponse {
    return PaginatedHotelsResponseFromJSONTyped(json, false);
}

export function PaginatedHotelsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): PaginatedHotelsResponse {
    if (json == null) {
        return json;
    }
    return {

        'data': ((json['data'] as Array<any>).map(HotelFromJSON)),
        'meta': PaginationMetaFromJSON(json['meta']),
    };
}

export function PaginatedHotelsResponseToJSON(json: any): PaginatedHotelsResponse {
    return PaginatedHotelsResponseToJSONTyped(json, false);
}

export function PaginatedHotelsResponseToJSONTyped(value?: PaginatedHotelsResponse | null, ignoreDiscriminator: boolean = false): any {
    if (value == null) {
        return value;
    }

    return {

        'data': ((value['data'] as Array<any>).map(HotelToJSON)),
        'meta': PaginationMetaToJSON(value['meta']),
    };
}
