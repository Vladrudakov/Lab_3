import * as runtime from '../runtime';
import {
    type ErrorResponse,
    ErrorResponseFromJSON,
    ErrorResponseToJSON,
} from '../models/ErrorResponse';
import {
    type PaginatedRoomsResponse,
    PaginatedRoomsResponseFromJSON,
    PaginatedRoomsResponseToJSON,
} from '../models/PaginatedRoomsResponse';
import {
    type Room,
    RoomFromJSON,
    RoomToJSON,
} from '../models/Room';
import {
    type RoomCreateRequest,
    RoomCreateRequestFromJSON,
    RoomCreateRequestToJSON,
} from '../models/RoomCreateRequest';
import {
    type RoomStatus,
    RoomStatusFromJSON,
    RoomStatusToJSON,
} from '../models/RoomStatus';
import {
    type RoomStatusUpdateRequest,
    RoomStatusUpdateRequestFromJSON,
    RoomStatusUpdateRequestToJSON,
} from '../models/RoomStatusUpdateRequest';
import {
    type RoomType,
    RoomTypeFromJSON,
    RoomTypeToJSON,
} from '../models/RoomType';
import {
    type RoomUpdateRequest,
    RoomUpdateRequestFromJSON,
    RoomUpdateRequestToJSON,
} from '../models/RoomUpdateRequest';

export interface CreateRoomRequest {

    hotelId: string;

    roomCreateRequest: RoomCreateRequest;
}

export interface DeleteRoomRequest {

    roomId: string;
}

export interface GetRoomByIdRequest {

    roomId: string;
}

export interface ListHotelRoomsRequest {

    hotelId: string;

    roomType?: RoomType;

    status?: RoomStatus;

    minPrice?: number;

    maxPrice?: number;

    minCapacity?: number;

    page?: number;

    limit?: number;
}

export interface UpdateRoomRequest {

    roomId: string;

    roomUpdateRequest: RoomUpdateRequest;
}

export interface UpdateRoomStatusRequest {

    roomId: string;

    roomStatusUpdateRequest: RoomStatusUpdateRequest;
}

export class RoomsApi extends runtime.BaseAPI {

    async createRoomRequestOpts(requestParameters: CreateRoomRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['hotelId'] == null) {
            throw new runtime.RequiredError(
                'hotelId',
                'Required parameter "hotelId" was null or undefined when calling createRoom().'
            );
        }

        if (requestParameters['roomCreateRequest'] == null) {
            throw new runtime.RequiredError(
                'roomCreateRequest',
                'Required parameter "roomCreateRequest" was null or undefined when calling createRoom().'
            );
        }

        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        headerParameters['Content-Type'] = 'application/json';

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("bearerAuth", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }

        let urlPath = `/hotels/{hotelId}/rooms`;
        urlPath = urlPath.replace('{hotelId}', encodeURIComponent(String(requestParameters['hotelId'])));

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: RoomCreateRequestToJSON(requestParameters['roomCreateRequest']),
        };
    }

    async createRoomRaw(requestParameters: CreateRoomRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Room>> {
        const requestOptions = await this.createRoomRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        return new runtime.JSONApiResponse(response, (jsonValue) => RoomFromJSON(jsonValue));
    }

    async createRoom(requestParameters: CreateRoomRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Room> {
        const response = await this.createRoomRaw(requestParameters, initOverrides);
        return await response.value();
    }

    async deleteRoomRequestOpts(requestParameters: DeleteRoomRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['roomId'] == null) {
            throw new runtime.RequiredError(
                'roomId',
                'Required parameter "roomId" was null or undefined when calling deleteRoom().'
            );
        }

        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("bearerAuth", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }

        let urlPath = `/rooms/{roomId}`;
        urlPath = urlPath.replace('{roomId}', encodeURIComponent(String(requestParameters['roomId'])));

        return {
            path: urlPath,
            method: 'DELETE',
            headers: headerParameters,
            query: queryParameters,
        };
    }

    async deleteRoomRaw(requestParameters: DeleteRoomRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<void>> {
        const requestOptions = await this.deleteRoomRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        return new runtime.VoidApiResponse(response);
    }

    async deleteRoom(requestParameters: DeleteRoomRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
        await this.deleteRoomRaw(requestParameters, initOverrides);
    }

    async getRoomByIdRequestOpts(requestParameters: GetRoomByIdRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['roomId'] == null) {
            throw new runtime.RequiredError(
                'roomId',
                'Required parameter "roomId" was null or undefined when calling getRoomById().'
            );
        }

        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        if (this.configuration && this.configuration.apiKey) {
            headerParameters["X-API-Key"] = await this.configuration.apiKey("X-API-Key");
        }

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("bearerAuth", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }

        let urlPath = `/rooms/{roomId}`;
        urlPath = urlPath.replace('{roomId}', encodeURIComponent(String(requestParameters['roomId'])));

        return {
            path: urlPath,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        };
    }

    async getRoomByIdRaw(requestParameters: GetRoomByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Room>> {
        const requestOptions = await this.getRoomByIdRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        return new runtime.JSONApiResponse(response, (jsonValue) => RoomFromJSON(jsonValue));
    }

    async getRoomById(requestParameters: GetRoomByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Room> {
        const response = await this.getRoomByIdRaw(requestParameters, initOverrides);
        return await response.value();
    }

    async listHotelRoomsRequestOpts(requestParameters: ListHotelRoomsRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['hotelId'] == null) {
            throw new runtime.RequiredError(
                'hotelId',
                'Required parameter "hotelId" was null or undefined when calling listHotelRooms().'
            );
        }

        const queryParameters: any = {};

        if (requestParameters['roomType'] != null) {
            queryParameters['roomType'] = requestParameters['roomType'];
        }

        if (requestParameters['status'] != null) {
            queryParameters['status'] = requestParameters['status'];
        }

        if (requestParameters['minPrice'] != null) {
            queryParameters['minPrice'] = requestParameters['minPrice'];
        }

        if (requestParameters['maxPrice'] != null) {
            queryParameters['maxPrice'] = requestParameters['maxPrice'];
        }

        if (requestParameters['minCapacity'] != null) {
            queryParameters['minCapacity'] = requestParameters['minCapacity'];
        }

        if (requestParameters['page'] != null) {
            queryParameters['page'] = requestParameters['page'];
        }

        if (requestParameters['limit'] != null) {
            queryParameters['limit'] = requestParameters['limit'];
        }

        const headerParameters: runtime.HTTPHeaders = {};

        if (this.configuration && this.configuration.apiKey) {
            headerParameters["X-API-Key"] = await this.configuration.apiKey("X-API-Key");
        }

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("bearerAuth", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }

        let urlPath = `/hotels/{hotelId}/rooms`;
        urlPath = urlPath.replace('{hotelId}', encodeURIComponent(String(requestParameters['hotelId'])));

        return {
            path: urlPath,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        };
    }

    async listHotelRoomsRaw(requestParameters: ListHotelRoomsRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<PaginatedRoomsResponse>> {
        const requestOptions = await this.listHotelRoomsRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        return new runtime.JSONApiResponse(response, (jsonValue) => PaginatedRoomsResponseFromJSON(jsonValue));
    }

    async listHotelRooms(requestParameters: ListHotelRoomsRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<PaginatedRoomsResponse> {
        const response = await this.listHotelRoomsRaw(requestParameters, initOverrides);
        return await response.value();
    }

    async updateRoomRequestOpts(requestParameters: UpdateRoomRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['roomId'] == null) {
            throw new runtime.RequiredError(
                'roomId',
                'Required parameter "roomId" was null or undefined when calling updateRoom().'
            );
        }

        if (requestParameters['roomUpdateRequest'] == null) {
            throw new runtime.RequiredError(
                'roomUpdateRequest',
                'Required parameter "roomUpdateRequest" was null or undefined when calling updateRoom().'
            );
        }

        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        headerParameters['Content-Type'] = 'application/json';

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("bearerAuth", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }

        let urlPath = `/rooms/{roomId}`;
        urlPath = urlPath.replace('{roomId}', encodeURIComponent(String(requestParameters['roomId'])));

        return {
            path: urlPath,
            method: 'PUT',
            headers: headerParameters,
            query: queryParameters,
            body: RoomUpdateRequestToJSON(requestParameters['roomUpdateRequest']),
        };
    }

    async updateRoomRaw(requestParameters: UpdateRoomRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Room>> {
        const requestOptions = await this.updateRoomRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        return new runtime.JSONApiResponse(response, (jsonValue) => RoomFromJSON(jsonValue));
    }

    async updateRoom(requestParameters: UpdateRoomRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Room> {
        const response = await this.updateRoomRaw(requestParameters, initOverrides);
        return await response.value();
    }

    async updateRoomStatusRequestOpts(requestParameters: UpdateRoomStatusRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['roomId'] == null) {
            throw new runtime.RequiredError(
                'roomId',
                'Required parameter "roomId" was null or undefined when calling updateRoomStatus().'
            );
        }

        if (requestParameters['roomStatusUpdateRequest'] == null) {
            throw new runtime.RequiredError(
                'roomStatusUpdateRequest',
                'Required parameter "roomStatusUpdateRequest" was null or undefined when calling updateRoomStatus().'
            );
        }

        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        headerParameters['Content-Type'] = 'application/json';

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("bearerAuth", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }

        let urlPath = `/rooms/{roomId}/status`;
        urlPath = urlPath.replace('{roomId}', encodeURIComponent(String(requestParameters['roomId'])));

        return {
            path: urlPath,
            method: 'PATCH',
            headers: headerParameters,
            query: queryParameters,
            body: RoomStatusUpdateRequestToJSON(requestParameters['roomStatusUpdateRequest']),
        };
    }

    async updateRoomStatusRaw(requestParameters: UpdateRoomStatusRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Room>> {
        const requestOptions = await this.updateRoomStatusRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        return new runtime.JSONApiResponse(response, (jsonValue) => RoomFromJSON(jsonValue));
    }

    async updateRoomStatus(requestParameters: UpdateRoomStatusRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Room> {
        const response = await this.updateRoomStatusRaw(requestParameters, initOverrides);
        return await response.value();
    }

}
