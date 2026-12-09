# HotelsApi

All URIs are relative to *https://api.hotelbooking.example.com/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**createHotel**](HotelsApi.md#createhotel) | **POST** /hotels | Create a hotel |
| [**deleteHotel**](HotelsApi.md#deletehotel) | **DELETE** /hotels/{hotelId} | Delete a hotel |
| [**getHotelById**](HotelsApi.md#gethotelbyid) | **GET** /hotels/{hotelId} | Get hotel by ID |
| [**listHotels**](HotelsApi.md#listhotels) | **GET** /hotels | List hotels |
| [**updateHotel**](HotelsApi.md#updatehotel) | **PUT** /hotels/{hotelId} | Update a hotel |



## createHotel

> Hotel createHotel(hotelCreateRequest)

Create a hotel

Register a new hotel property in the booking system. Requires Bearer JWT authentication.

### Example

```ts
import {
  Configuration,
  HotelsApi,
} from 'hotel-booking-sdk';
import type { CreateHotelRequest } from 'hotel-booking-sdk';

async function example() {
  console.log("🚀 Testing hotel-booking-sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new HotelsApi(config);

  const body = {
    // HotelCreateRequest | Hotel details to create.
    hotelCreateRequest: {"name":"Grand Aurora Hotel","description":"Five-star boutique hotel in the historic city center with panoramic views.","starRating":5,"address":{"street":"12 Khreshchatyk St","city":"Kyiv","country":"UA","postalCode":"01001"},"phone":"+380441234567","email":"reservations@grandaurora.example.com","amenities":["wifi","spa","pool","gym"],"checkInTime":"14:00","checkOutTime":"12:00"},
  } satisfies CreateHotelRequest;

  try {
    const data = await api.createHotel(body);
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
| **hotelCreateRequest** | [HotelCreateRequest](HotelCreateRequest.md) | Hotel details to create. | |

### Return type

[**Hotel**](Hotel.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Hotel created successfully. |  * Location - Relative URL of the newly created hotel resource. <br>  |
| **400** | Invalid request parameters or malformed JSON payload. |  -  |
| **401** | Authentication credentials are missing, expired, or invalid. |  -  |
| **409** | The operation conflicts with the current state of the resource (e.g., duplicate room number or occupied room deletion). |  -  |
| **500** | Unexpected server error. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## deleteHotel

> deleteHotel(hotelId)

Delete a hotel

Permanently delete a hotel property. Returns 409 Conflict if any rooms are currently occupied.

### Example

```ts
import {
  Configuration,
  HotelsApi,
} from 'hotel-booking-sdk';
import type { DeleteHotelRequest } from 'hotel-booking-sdk';

async function example() {
  console.log("🚀 Testing hotel-booking-sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new HotelsApi(config);

  const body = {
    // string | Unique UUID identifier of the hotel.
    hotelId: 550e8400-e29b-41d4-a716-446655440000,
  } satisfies DeleteHotelRequest;

  try {
    const data = await api.deleteHotel(body);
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
| **204** | Hotel deleted successfully. No content returned. |  -  |
| **401** | Authentication credentials are missing, expired, or invalid. |  -  |
| **404** | The requested hotel or room resource was not found. |  -  |
| **409** | The operation conflicts with the current state of the resource (e.g., duplicate room number or occupied room deletion). |  -  |
| **500** | Unexpected server error. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getHotelById

> Hotel getHotelById(hotelId)

Get hotel by ID

Retrieve complete metadata for a single hotel identified by its UUID.

### Example

```ts
import {
  Configuration,
  HotelsApi,
} from 'hotel-booking-sdk';
import type { GetHotelByIdRequest } from 'hotel-booking-sdk';

async function example() {
  console.log("🚀 Testing hotel-booking-sdk SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: apiKeyAuth
    apiKey: "YOUR API KEY",
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new HotelsApi(config);

  const body = {
    // string | Unique UUID identifier of the hotel.
    hotelId: 550e8400-e29b-41d4-a716-446655440000,
  } satisfies GetHotelByIdRequest;

  try {
    const data = await api.getHotelById(body);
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

### Return type

[**Hotel**](Hotel.md)

### Authorization

[apiKeyAuth](../README.md#apiKeyAuth), [bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Hotel details retrieved successfully. |  -  |
| **401** | Authentication credentials are missing, expired, or invalid. |  -  |
| **404** | The requested hotel or room resource was not found. |  -  |
| **500** | Unexpected server error. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listHotels

> PaginatedHotelsResponse listHotels(city, country, minRating, maxRating, amenity, sortBy, page, limit)

List hotels

Retrieve a paginated list of hotels with optional filtering by location, star rating, and amenities.

### Example

```ts
import {
  Configuration,
  HotelsApi,
} from 'hotel-booking-sdk';
import type { ListHotelsRequest } from 'hotel-booking-sdk';

async function example() {
  console.log("🚀 Testing hotel-booking-sdk SDK...");
  const config = new Configuration({ 
    // To configure API key authorization: apiKeyAuth
    apiKey: "YOUR API KEY",
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new HotelsApi(config);

  const body = {
    // string | Filter hotels by city name (case-insensitive substring match). (optional)
    city: Kyiv,
    // string | Filter hotels by ISO 3166-1 alpha-2 country code. (optional)
    country: UA,
    // number | Minimum star rating (1 to 5). (optional)
    minRating: 4,
    // number | Maximum star rating (1 to 5). (optional)
    maxRating: 5,
    // string | Filter hotels that include a specific amenity (e.g. wifi, spa, pool). (optional)
    amenity: spa,
    // 'name' | 'starRating' | 'createdAt' | Field used to sort the returned hotel list. (optional)
    sortBy: sortBy_example,
    // number | Page number (1-based). (optional)
    page: 1,
    // number | Maximum number of items returned per page. (optional)
    limit: 20,
  } satisfies ListHotelsRequest;

  try {
    const data = await api.listHotels(body);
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
| **city** | `string` | Filter hotels by city name (case-insensitive substring match). | [Optional] [Defaults to `undefined`] |
| **country** | `string` | Filter hotels by ISO 3166-1 alpha-2 country code. | [Optional] [Defaults to `undefined`] |
| **minRating** | `number` | Minimum star rating (1 to 5). | [Optional] [Defaults to `undefined`] |
| **maxRating** | `number` | Maximum star rating (1 to 5). | [Optional] [Defaults to `undefined`] |
| **amenity** | `string` | Filter hotels that include a specific amenity (e.g. wifi, spa, pool). | [Optional] [Defaults to `undefined`] |
| **sortBy** | `name`, `starRating`, `createdAt` | Field used to sort the returned hotel list. | [Optional] [Defaults to `&#39;starRating&#39;`] [Enum: name, starRating, createdAt] |
| **page** | `number` | Page number (1-based). | [Optional] [Defaults to `1`] |
| **limit** | `number` | Maximum number of items returned per page. | [Optional] [Defaults to `20`] |

### Return type

[**PaginatedHotelsResponse**](PaginatedHotelsResponse.md)

### Authorization

[apiKeyAuth](../README.md#apiKeyAuth), [bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | A paginated list of hotels. |  -  |
| **400** | Invalid request parameters or malformed JSON payload. |  -  |
| **401** | Authentication credentials are missing, expired, or invalid. |  -  |
| **500** | Unexpected server error. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## updateHotel

> Hotel updateHotel(hotelId, hotelUpdateRequest)

Update a hotel

Replace all mutable properties of an existing hotel. Requires Bearer JWT authentication.

### Example

```ts
import {
  Configuration,
  HotelsApi,
} from 'hotel-booking-sdk';
import type { UpdateHotelRequest } from 'hotel-booking-sdk';

async function example() {
  console.log("🚀 Testing hotel-booking-sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new HotelsApi(config);

  const body = {
    // string | Unique UUID identifier of the hotel.
    hotelId: 550e8400-e29b-41d4-a716-446655440000,
    // HotelUpdateRequest | Updated hotel payload.
    hotelUpdateRequest: {"name":"Grand Aurora Hotel & Spa","description":"Renovated five-star boutique hotel with rooftop restaurant and wellness center.","starRating":5,"address":{"street":"12 Khreshchatyk St","city":"Kyiv","country":"UA","postalCode":"01001"},"phone":"+380441234567","email":"bookings@grandaurora.example.com","amenities":["wifi","spa","pool","gym","rooftop_bar"],"checkInTime":"14:00","checkOutTime":"12:00"},
  } satisfies UpdateHotelRequest;

  try {
    const data = await api.updateHotel(body);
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
| **hotelUpdateRequest** | [HotelUpdateRequest](HotelUpdateRequest.md) | Updated hotel payload. | |

### Return type

[**Hotel**](Hotel.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Hotel updated successfully. |  -  |
| **400** | Invalid request parameters or malformed JSON payload. |  -  |
| **401** | Authentication credentials are missing, expired, or invalid. |  -  |
| **404** | The requested hotel or room resource was not found. |  -  |
| **409** | The operation conflicts with the current state of the resource (e.g., duplicate room number or occupied room deletion). |  -  |
| **500** | Unexpected server error. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

