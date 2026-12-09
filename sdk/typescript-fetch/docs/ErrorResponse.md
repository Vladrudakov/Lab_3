
# ErrorResponse

Standard error response body returned on 4xx and 5xx responses.

## Properties

Name | Type
------------ | -------------
`code` | string
`message` | string
`timestamp` | Date
`details` | [Array&lt;ValidationErrorDetail&gt;](ValidationErrorDetail.md)

## Example

```typescript
import type { ErrorResponse } from 'hotel-booking-sdk'

// TODO: Update the object below with actual values
const example = {
  "code": VALIDATION_ERROR,
  "message": One or more fields in the request payload are invalid.,
  "timestamp": 2026-03-25T12:00Z,
  "details": null,
} satisfies ErrorResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ErrorResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


