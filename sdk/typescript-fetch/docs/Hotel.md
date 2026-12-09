
# Hotel

Represents a hotel property in the booking system.

## Properties

Name | Type
------------ | -------------
`id` | string
`name` | string
`description` | string
`starRating` | number
`address` | [Address](Address.md)
`phone` | string
`email` | string
`amenities` | Array&lt;string&gt;
`checkInTime` | string
`checkOutTime` | string
`totalRooms` | number
`createdAt` | Date
`updatedAt` | Date

## Example

```typescript
import type { Hotel } from 'hotel-booking-sdk'

// TODO: Update the object below with actual values
const example = {
  "id": 550e8400-e29b-41d4-a716-446655440000,
  "name": Grand Aurora Hotel,
  "description": Five-star boutique hotel in the historic city center with panoramic views.,
  "starRating": 5,
  "address": null,
  "phone": +380441234567,
  "email": reservations@grandaurora.example.com,
  "amenities": ["wifi","spa","pool","gym"],
  "checkInTime": 14:00,
  "checkOutTime": 12:00,
  "totalRooms": 84,
  "createdAt": 2026-01-15T10:30Z,
  "updatedAt": 2026-03-20T14:15Z,
} satisfies Hotel

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as Hotel
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


