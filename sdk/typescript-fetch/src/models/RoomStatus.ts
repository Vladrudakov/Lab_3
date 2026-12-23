export const RoomStatus = {
    Available: 'available',
    Occupied: 'occupied',
    Maintenance: 'maintenance',
} as const;
export type RoomStatus = typeof RoomStatus[keyof typeof RoomStatus];

export function instanceOfRoomStatus(value: any): boolean {
    for (const key in RoomStatus) {
        if (Object.prototype.hasOwnProperty.call(RoomStatus, key)) {
            if (RoomStatus[key as keyof typeof RoomStatus] === value) {
                return true;
            }
        }
    }
    return false;
}

export function RoomStatusFromJSON(json: any): RoomStatus {
    return RoomStatusFromJSONTyped(json, false);
}

export function RoomStatusFromJSONTyped(json: any, ignoreDiscriminator: boolean): RoomStatus {
    return json as RoomStatus;
}

export function RoomStatusToJSON(value?: RoomStatus | null): any {
    return value as any;
}

export function RoomStatusToJSONTyped(value: any, ignoreDiscriminator: boolean): RoomStatus {
    return value as RoomStatus;
}
