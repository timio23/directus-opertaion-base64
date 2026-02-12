import { defineOperationApp } from '@directus/extensions-sdk';

export default defineOperationApp({
	id: 'directus-operation-base64',
	name: 'Base64 Encode/Decode',
	icon: 'code_blocks',
	description: 'Encode or Decode strings with base64 in Directus Flows',
	overview: ({ option }) => [
		{
			label: 'Option',
			text: option,
		},
	],
	options: [
		{
			field: 'option',
			name: 'Encode/Decode',
			type: 'string',
			meta: {
				interface: 'select-dropdown',
				required: true,
				width: 'half',
				options: {
					choices: [
						{
							text: 'Encode',
							value: 'encode',
						},
						{
							text: 'Decode',
							value: 'decode',
						},
					],
				},
			},
			schema: {
				default_value: 'encode',
			},
		},
		{
			field: 'payload',
			name: '$t:operations.item-update.payload',
			type: 'text',
			meta: {
				width: 'full',
				interface: 'input-multiline',
				note: 'Text to encode or decode.',
				required: true,
			},
		},
	],
});
