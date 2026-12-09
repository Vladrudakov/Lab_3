
# RoomCreateRequest

Payload for adding a new room to a hotel.

## Properties

Name | Type
------------ | -------------
`roomNumber` | string
`floor` | number
`roomType` | [RoomType](RoomType.md)
`pricePerNight` | number
`currency` | string
`capacity` | number
`areaSqm` | number
`status` | [RoomStatus](RoomStatus.md)
`amenities` | Array&lt;string&gt;
`description` | string

## Example

```typescript
import type { RoomCreateRequest } from 'hotel-booking-sdk'

// TODO: Update the object below with actual values
const example = {
  "roomNumber": 305,
  "floor": 3,
  "roomType": null,
  "pricePerNight": 185.0,
  "currency": USD,
  "capacity": 2,
  "areaSqm": 38.5,
  "status": null,
  "amenities": ["king_bed","balcony","minibar"],
  "description": Bright deluxe room overlooking the central boulevard with private balcony.,
} satisfies RoomCreateRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as RoomCreateRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


