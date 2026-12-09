
# HotelUpdateRequest

Payload for full replacement of an existing hotel.

## Properties

Name | Type
------------ | -------------
`name` | string
`description` | string
`starRating` | number
`address` | [Address](Address.md)
`phone` | string
`email` | string
`amenities` | Array&lt;string&gt;
`checkInTime` | string
`checkOutTime` | string

## Example

```typescript
import type { HotelUpdateRequest } from 'hotel-booking-sdk'

// TODO: Update the object below with actual values
const example = {
  "name": Grand Aurora Hotel & Spa,
  "description": Renovated five-star boutique hotel with rooftop restaurant and wellness center.,
  "starRating": 5,
  "address": null,
  "phone": +380441234567,
  "email": bookings@grandaurora.example.com,
  "amenities": ["wifi","spa","pool","gym","rooftop_bar"],
  "checkInTime": 14:00,
  "checkOutTime": 12:00,
} satisfies HotelUpdateRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as HotelUpdateRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


