# RoomsApi

All URIs are relative to *https://api.hotelbooking.example.com/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**createRoom**](RoomsApi.md#createroom) | **POST** /hotels/{hotelId}/rooms | Create a room in a hotel |
| [**deleteRoom**](RoomsApi.md#deleteroom) | **DELETE** /rooms/{roomId} | Delete a room |
| [**getRoomById**](RoomsApi.md#getroombyid) | **GET** /rooms/{roomId} | Get room by ID |
| [**listHotelRooms**](RoomsApi.md#listhotelrooms) | **GET** /hotels/{hotelId}/rooms | List rooms in a hotel |
| [**updateRoom**](RoomsApi.md#updateroom) | **PUT** /rooms/{roomId} | Update a room |
| [**updateRoomStatus**](RoomsApi.md#updateroomstatus) | **PATCH** /rooms/{roomId}/status | Update room availability status |



## createRoom

> Room createRoom(hotelId, roomCreateRequest)

Create a room in a hotel

Add a new room to an existing hotel. Room numbers must be unique within the same hotel.

### Example

```ts
import {
  Configuration,
  RoomsApi,
} from 'hotel-booking-sdk';
import type { CreateRoomRequest } from 'hotel-booking-sdk';

async function example() {
  console.log("🚀 Testing hotel-booking-sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new RoomsApi(config);

  const body = {
    // string | Unique UUID identifier of the hotel.
    hotelId: 550e8400-e29b-41d4-a716-446655440000,
    // RoomCreateRequest | Room configuration details.
    roomCreateRequest: {"roomNumber":"305","floor":3,"roomType":"deluxe","pricePerNight":185.0,"currency":"USD","capacity":2,"areaSqm":38.5,"status":"available","amenities":["king_bed","balcony","minibar","air_conditioning"],"description":"Bright deluxe room overlooking the central boulevard with private balcony."},
  } satisfies CreateRoomRequest;

  try {
    const data = await api.createRoom(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **hotelId** | `string` | Unique UUID identifier of the hotel. | [Defaults to `undefined`] |
| **roomCreateRequest** | [RoomCreateRequest](RoomCreateRequest.md) | Room configuration details. | |

### Return type

[**Room**](Room.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Room created successfully. |  * Location - Relative URL of the newly created room resource. <br>  |
| **400** | Invalid request parameters or malformed JSON payload. |  -  |
| **401** | Authentication credentials are missing, expired, or invalid. |  -  |
| **404** | The requested hotel or room resource was not found. |  -  |
| **409** | The operation conflicts with the current state of the resource (e.g., duplicate room number or occupied room deletion). |  -  |
| **500** | Unexpected server error. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## deleteRoom

> deleteRoom(roomId)

Delete a room

Remove a room from a hotel. Returns 409 Conflict if the room is currently occupied.

### Example

```ts
import {
  Configuration,
  RoomsApi,
} from 'hotel-booking-sdk';
import type { DeleteRoomRequest } from 'hotel-booking-sdk';

async function example() {
  console.log("🚀 Testing hotel-booking-sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new RoomsApi(config);

  const body = {
    // string | Unique UUID identifier of the room.
    roomId: 7b9e3f10-8c4a-4b2e-9a1d-1234567890ab,
  } satisfies DeleteRoomRequest;

  try {
    const data = await api.deleteRoom(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **roomId** | `string` | Unique UUID identifier of the room. | [Defaults to `undefined`] |

### Return type

`void` (Empty response body)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **204** | Room deleted successfully. No content returned. |  -  |
| **401** | Authentication credentials are missing, expired, or invalid. |  -  |
| **404** | The requested hotel or room resource was not found. |  -  |
| **409** | The operation conflicts with the current state of the resource (e.g., duplicate room number or occupied room deletion). |  -  |
| **500** | Unexpected server error. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getRoomById

> Room getRoomById(roomId)

Get room by ID

Retrieve full details of a single room by its unique UUID.

### Example

```ts
import {
  Configuration,
  RoomsApi,
} from 'hotel-booking-sdk';
import type { GetRoomByIdRequest } from 'hotel-booking-sdk';

async function example() {
  console.log("🚀 Testing hotel-booking-sdk SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: apiKeyAuth
    apiKey: "YOUR API KEY",
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new RoomsApi(config);

  const body = {
    // string | Unique UUID identifier of the room.
    roomId: 7b9e3f10-8c4a-4b2e-9a1d-1234567890ab,
  } satisfies GetRoomByIdRequest;

  try {
    const data = await api.getRoomById(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **roomId** | `string` | Unique UUID identifier of the room. | [Defaults to `undefined`] |

### Return type

[**Room**](Room.md)

### Authorization

[apiKeyAuth](../README.md#apiKeyAuth), [bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Room retrieved successfully. |  -  |
| **401** | Authentication credentials are missing, expired, or invalid. |  -  |
| **404** | The requested hotel or room resource was not found. |  -  |
| **500** | Unexpected server error. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listHotelRooms

> PaginatedRoomsResponse listHotelRooms(hotelId, roomType, status, minPrice, maxPrice, minCapacity, page, limit)

List rooms in a hotel

Retrieve a paginated list of rooms belonging to a specific hotel, with optional filters for type, status, price range, and guest capacity.

### Example

```ts
import {
  Configuration,
  RoomsApi,
} from 'hotel-booking-sdk';
import type { ListHotelRoomsRequest } from 'hotel-booking-sdk';

async function example() {
  console.log("🚀 Testing hotel-booking-sdk SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: apiKeyAuth
    apiKey: "YOUR API KEY",
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new RoomsApi(config);

  const body = {
    // string | Unique UUID identifier of the hotel.
    hotelId: 550e8400-e29b-41d4-a716-446655440000,
    // RoomType | Filter by room category. (optional)
    roomType: ...,
    // RoomStatus | Filter by current room availability status. (optional)
    status: ...,
    // number | Minimum nightly price (inclusive). (optional)
    minPrice: 80.0,
    // number | Maximum nightly price (inclusive). (optional)
    maxPrice: 300.0,
    // number | Minimum number of guests the room must accommodate. (optional)
    minCapacity: 2,
    // number | Page number (1-based). (optional)
    page: 1,
    // number | Maximum number of items returned per page. (optional)
    limit: 20,
  } satisfies ListHotelRoomsRequest;

  try {
    const data = await api.listHotelRooms(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **hotelId** | `string` | Unique UUID identifier of the hotel. | [Defaults to `undefined`] |
| **roomType** | `RoomType` | Filter by room category. | [Optional] [Defaults to `undefined`] [Enum: single, double, suite, deluxe, penthouse] |
| **status** | `RoomStatus` | Filter by current room availability status. | [Optional] [Defaults to `undefined`] [Enum: available, occupied, maintenance] |
| **minPrice** | `number` | Minimum nightly price (inclusive). | [Optional] [Defaults to `undefined`] |
| **maxPrice** | `number` | Maximum nightly price (inclusive). | [Optional] [Defaults to `undefined`] |
| **minCapacity** | `number` | Minimum number of guests the room must accommodate. | [Optional] [Defaults to `undefined`] |
| **page** | `number` | Page number (1-based). | [Optional] [Defaults to `1`] |
| **limit** | `number` | Maximum number of items returned per page. | [Optional] [Defaults to `20`] |

### Return type

[**PaginatedRoomsResponse**](PaginatedRoomsResponse.md)

### Authorization

[apiKeyAuth](../README.md#apiKeyAuth), [bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | A paginated list of rooms for the specified hotel. |  -  |
| **400** | Invalid request parameters or malformed JSON payload. |  -  |
| **401** | Authentication credentials are missing, expired, or invalid. |  -  |
| **404** | The requested hotel or room resource was not found. |  -  |
| **500** | Unexpected server error. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## updateRoom

> Room updateRoom(roomId, roomUpdateRequest)

Update a room

Replace all mutable properties of an existing room (number, type, nightly rate, capacity, amenities, and status).

### Example

```ts
import {
  Configuration,
  RoomsApi,
} from 'hotel-booking-sdk';
import type { UpdateRoomRequest } from 'hotel-booking-sdk';

async function example() {
  console.log("🚀 Testing hotel-booking-sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new RoomsApi(config);

  const body = {
    // string | Unique UUID identifier of the room.
    roomId: 7b9e3f10-8c4a-4b2e-9a1d-1234567890ab,
    // RoomUpdateRequest | Updated room payload.
    roomUpdateRequest: {"roomNumber":"305","floor":3,"roomType":"deluxe","pricePerNight":199.0,"currency":"USD","capacity":3,"areaSqm":38.5,"status":"available","amenities":["king_bed","sofa_bed","balcony","minibar","air_conditioning"],"description":"Updated deluxe room with additional sofa bed and renovated balcony."},
  } satisfies UpdateRoomRequest;

  try {
    const data = await api.updateRoom(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **roomId** | `string` | Unique UUID identifier of the room. | [Defaults to `undefined`] |
| **roomUpdateRequest** | [RoomUpdateRequest](RoomUpdateRequest.md) | Updated room payload. | |

### Return type

[**Room**](Room.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Room updated successfully. |  -  |
| **400** | Invalid request parameters or malformed JSON payload. |  -  |
| **401** | Authentication credentials are missing, expired, or invalid. |  -  |
| **404** | The requested hotel or room resource was not found. |  -  |
| **409** | The operation conflicts with the current state of the resource (e.g., duplicate room number or occupied room deletion). |  -  |
| **500** | Unexpected server error. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## updateRoomStatus

> Room updateRoomStatus(roomId, roomStatusUpdateRequest)

Update room availability status

Change only the operational availability status of a room (&#x60;available&#x60;, &#x60;occupied&#x60;, or &#x60;maintenance&#x60;).

### Example

```ts
import {
  Configuration,
  RoomsApi,
} from 'hotel-booking-sdk';
import type { UpdateRoomStatusRequest } from 'hotel-booking-sdk';

async function example() {
  console.log("🚀 Testing hotel-booking-sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new RoomsApi(config);

  const body = {
    // string | Unique UUID identifier of the room.
    roomId: 7b9e3f10-8c4a-4b2e-9a1d-1234567890ab,
    // RoomStatusUpdateRequest | New operational status for the room.
    roomStatusUpdateRequest: {"status":"maintenance","note":"Scheduled air conditioning servicing"},
  } satisfies UpdateRoomStatusRequest;

  try {
    const data = await api.updateRoomStatus(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **roomId** | `string` | Unique UUID identifier of the room. | [Defaults to `undefined`] |
| **roomStatusUpdateRequest** | [RoomStatusUpdateRequest](RoomStatusUpdateRequest.md) | New operational status for the room. | |

### Return type

[**Room**](Room.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Room status updated successfully. |  -  |
| **400** | Invalid request parameters or malformed JSON payload. |  -  |
| **401** | Authentication credentials are missing, expired, or invalid. |  -  |
| **404** | The requested hotel or room resource was not found. |  -  |
| **500** | Unexpected server error. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

