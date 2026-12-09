
# Room

Represents an individual bookable room inside a hotel.

## Properties

Name | Type
------------ | -------------
`id` | string
`hotelId` | string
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
`createdAt` | Date
`updatedAt` | Date

## Example

```typescript
import type { Room } from 'hotel-booking-sdk'

// TODO: Update the object below with actual values
const example = {
  "id": 7b9e3f10-8c4a-4b2e-9a1d-1234567890ab,
  "hotelId": 550e8400-e29b-41d4-a716-446655440000,
  "roomNumber": 305,
  "floor": 3,
  "roomType": null,
  "pricePerNight": 185.0,
  "currency": USD,
  "capacity": 2,
  "areaSqm": 38.5,
  "status": null,
  "amenities": ["king_bed","balcony","minibar","air_conditioning"],
  "description": Bright deluxe room overlooking the central boulevard with private balcony.,
  "createdAt": 2026-01-16T08:00Z,
  "updatedAt": 2026-03-21T09:10Z,
} satisfies Room

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as Room
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


