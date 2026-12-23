export const RoomType = {
    Single: 'single',
    Double: 'double',
    Suite: 'suite',
    Deluxe: 'deluxe',
    Penthouse: 'penthouse',
} as const;
export type RoomType = typeof RoomType[keyof typeof RoomType];

export function instanceOfRoomType(value: any): boolean {
    for (const key in RoomType) {
        if (Object.prototype.hasOwnProperty.call(RoomType, key)) {
            if (RoomType[key as keyof typeof RoomType] === value) {
                return true;
            }
        }
    }
    return false;
}

export function RoomTypeFromJSON(json: any): RoomType {
    return RoomTypeFromJSONTyped(json, false);
}

export function RoomTypeFromJSONTyped(json: any, ignoreDiscriminator: boolean): RoomType {
    return json as RoomType;
}

export function RoomTypeToJSON(value?: RoomType | null): any {
    return value as any;
}

export function RoomTypeToJSONTyped(value: any, ignoreDiscriminator: boolean): RoomType {
    return value as RoomType;
}
