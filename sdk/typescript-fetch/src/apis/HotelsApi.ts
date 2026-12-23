import * as runtime from '../runtime';
import {
    type ErrorResponse,
    ErrorResponseFromJSON,
    ErrorResponseToJSON,
} from '../models/ErrorResponse';
import {
    type Hotel,
    HotelFromJSON,
    HotelToJSON,
} from '../models/Hotel';
import {
    type HotelCreateRequest,
    HotelCreateRequestFromJSON,
    HotelCreateRequestToJSON,
} from '../models/HotelCreateRequest';
import {
    type HotelUpdateRequest,
    HotelUpdateRequestFromJSON,
    HotelUpdateRequestToJSON,
} from '../models/HotelUpdateRequest';
import {
    type PaginatedHotelsResponse,
    PaginatedHotelsResponseFromJSON,
    PaginatedHotelsResponseToJSON,
} from '../models/PaginatedHotelsResponse';

export interface CreateHotelRequest {

    hotelCreateRequest: HotelCreateRequest;
}

export interface DeleteHotelRequest {

    hotelId: string;
}

export interface GetHotelByIdRequest {

    hotelId: string;
}

export interface ListHotelsRequest {

    city?: string;

    country?: string;

    minRating?: number;

    maxRating?: number;

    amenity?: string;

    sortBy?: ListHotelsSortByEnum;

    page?: number;

    limit?: number;
}

export interface UpdateHotelRequest {

    hotelId: string;

    hotelUpdateRequest: HotelUpdateRequest;
}

export class HotelsApi extends runtime.BaseAPI {

    async createHotelRequestOpts(requestParameters: CreateHotelRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['hotelCreateRequest'] == null) {
            throw new runtime.RequiredError(
                'hotelCreateRequest',
                'Required parameter "hotelCreateRequest" was null or undefined when calling createHotel().'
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

        let urlPath = `/hotels`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: HotelCreateRequestToJSON(requestParameters['hotelCreateRequest']),
        };
    }

    async createHotelRaw(requestParameters: CreateHotelRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Hotel>> {
        const requestOptions = await this.createHotelRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        return new runtime.JSONApiResponse(response, (jsonValue) => HotelFromJSON(jsonValue));
    }

    async createHotel(requestParameters: CreateHotelRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Hotel> {
        const response = await this.createHotelRaw(requestParameters, initOverrides);
        return await response.value();
    }

    async deleteHotelRequestOpts(requestParameters: DeleteHotelRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['hotelId'] == null) {
            throw new runtime.RequiredError(
                'hotelId',
                'Required parameter "hotelId" was null or undefined when calling deleteHotel().'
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

        let urlPath = `/hotels/{hotelId}`;
        urlPath = urlPath.replace('{hotelId}', encodeURIComponent(String(requestParameters['hotelId'])));

        return {
            path: urlPath,
            method: 'DELETE',
            headers: headerParameters,
            query: queryParameters,
        };
    }

    async deleteHotelRaw(requestParameters: DeleteHotelRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<void>> {
        const requestOptions = await this.deleteHotelRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        return new runtime.VoidApiResponse(response);
    }

    async deleteHotel(requestParameters: DeleteHotelRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<void> {
        await this.deleteHotelRaw(requestParameters, initOverrides);
    }

    async getHotelByIdRequestOpts(requestParameters: GetHotelByIdRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['hotelId'] == null) {
            throw new runtime.RequiredError(
                'hotelId',
                'Required parameter "hotelId" was null or undefined when calling getHotelById().'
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

        let urlPath = `/hotels/{hotelId}`;
        urlPath = urlPath.replace('{hotelId}', encodeURIComponent(String(requestParameters['hotelId'])));

        return {
            path: urlPath,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        };
    }

    async getHotelByIdRaw(requestParameters: GetHotelByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Hotel>> {
        const requestOptions = await this.getHotelByIdRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        return new runtime.JSONApiResponse(response, (jsonValue) => HotelFromJSON(jsonValue));
    }

    async getHotelById(requestParameters: GetHotelByIdRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Hotel> {
        const response = await this.getHotelByIdRaw(requestParameters, initOverrides);
        return await response.value();
    }

    async listHotelsRequestOpts(requestParameters: ListHotelsRequest): Promise<runtime.RequestOpts> {
        const queryParameters: any = {};

        if (requestParameters['city'] != null) {
            queryParameters['city'] = requestParameters['city'];
        }

        if (requestParameters['country'] != null) {
            queryParameters['country'] = requestParameters['country'];
        }

        if (requestParameters['minRating'] != null) {
            queryParameters['minRating'] = requestParameters['minRating'];
        }

        if (requestParameters['maxRating'] != null) {
            queryParameters['maxRating'] = requestParameters['maxRating'];
        }

        if (requestParameters['amenity'] != null) {
            queryParameters['amenity'] = requestParameters['amenity'];
        }

        if (requestParameters['sortBy'] != null) {
            queryParameters['sortBy'] = requestParameters['sortBy'];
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

        let urlPath = `/hotels`;

        return {
            path: urlPath,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        };
    }

    async listHotelsRaw(requestParameters: ListHotelsRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<PaginatedHotelsResponse>> {
        const requestOptions = await this.listHotelsRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        return new runtime.JSONApiResponse(response, (jsonValue) => PaginatedHotelsResponseFromJSON(jsonValue));
    }

    async listHotels(requestParameters: ListHotelsRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<PaginatedHotelsResponse> {
        const response = await this.listHotelsRaw(requestParameters, initOverrides);
        return await response.value();
    }

    async updateHotelRequestOpts(requestParameters: UpdateHotelRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['hotelId'] == null) {
            throw new runtime.RequiredError(
                'hotelId',
                'Required parameter "hotelId" was null or undefined when calling updateHotel().'
            );
        }

        if (requestParameters['hotelUpdateRequest'] == null) {
            throw new runtime.RequiredError(
                'hotelUpdateRequest',
                'Required parameter "hotelUpdateRequest" was null or undefined when calling updateHotel().'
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

        let urlPath = `/hotels/{hotelId}`;
        urlPath = urlPath.replace('{hotelId}', encodeURIComponent(String(requestParameters['hotelId'])));

        return {
            path: urlPath,
            method: 'PUT',
            headers: headerParameters,
            query: queryParameters,
            body: HotelUpdateRequestToJSON(requestParameters['hotelUpdateRequest']),
        };
    }

    async updateHotelRaw(requestParameters: UpdateHotelRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<Hotel>> {
        const requestOptions = await this.updateHotelRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        return new runtime.JSONApiResponse(response, (jsonValue) => HotelFromJSON(jsonValue));
    }

    async updateHotel(requestParameters: UpdateHotelRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<Hotel> {
        const response = await this.updateHotelRaw(requestParameters, initOverrides);
        return await response.value();
    }

}

export const ListHotelsSortByEnum = {
    Name: 'name',
    StarRating: 'starRating',
    CreatedAt: 'createdAt',
} as const;
export type ListHotelsSortByEnum = typeof ListHotelsSortByEnum[keyof typeof ListHotelsSortByEnum];
