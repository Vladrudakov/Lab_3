import { mapValues } from '../runtime';
import type { RoomStatus } from './RoomStatus';
import {
    RoomStatusFromJSON,
    RoomStatusFromJSONTyped,
    RoomStatusToJSON,
    RoomStatusToJSONTyped,
} from './RoomStatus';

export interface RoomStatusUpdateRequest {

    status: RoomStatus;

    note?: string;
}

export function instanceOfRoomStatusUpdateRequest(value: object): value is RoomStatusUpdateRequest {
    if (!('status' in value) || value['status'] === undefined) return false;
    return true;
}

export function RoomStatusUpdateRequestFromJSON(json: any): RoomStatusUpdateRequest {
    return RoomStatusUpdateRequestFromJSONTyped(json, false);
}

export function RoomStatusUpdateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): RoomStatusUpdateRequest {
    if (json == null) {
        return json;
    }
    return {

        'status': RoomStatusFromJSON(json['status']),
        'note': json['note'] == null ? undefined : json['note'],
    };
}

export function RoomStatusUpdateRequestToJSON(json: any): RoomStatusUpdateRequest {
    return RoomStatusUpdateRequestToJSONTyped(json, false);
}

export function RoomStatusUpdateRequestToJSONTyped(value?: RoomStatusUpdateRequest | null, ignoreDiscriminator: boolean = false): any {
    if (value == null) {
        return value;
    }

    return {

        'status': RoomStatusToJSON(value['status']),
        'note': value['note'],
    };
}
