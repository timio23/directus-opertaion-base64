# Directus Operation Base64

Encode or Decode any string using base64. This uses the native Buffer function from NodeJS.

## Installation
This extension supports [Directus 11.x](https://directus.io/). In the root of your Directus server project run:

`$ npm i @timio23/directus-operation-base64`

... and then restart Directus!

## Prerequisites

- Directus 11.x

## Usage

When creating or editing a flow:

1. Add a new operation and select Base64 Encode/Decode from the list
2. Choose whether to Encode or Decode a string
3. Populate the payload

The response will be the result in plain text.

## License

MIT