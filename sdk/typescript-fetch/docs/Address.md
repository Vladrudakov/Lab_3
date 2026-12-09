
# Address

Physical postal address of a hotel.

## Properties

Name | Type
------------ | -------------
`street` | string
`city` | string
`country` | string
`postalCode` | string

## Example

```typescript
import type { Address } from 'hotel-booking-sdk'

// TODO: Update the object below with actual values
const example = {
  "street": 12 Khreshchatyk St,
  "city": Kyiv,
  "country": UA,
  "postalCode": 01001,
} satisfies Address

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as Address
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


