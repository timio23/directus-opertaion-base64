import { defineOperationApi } from '@directus/extensions-sdk';

type Options = {
	option: "encode" | "decode" | null;
	payload: string;
};

export default defineOperationApi<Options>({
	id: 'directus-operation-base64',
	handler: ({ payload, option }) => {
		if(!payload) throw({
			error: "No payload provided.",
		});
		const content = typeof payload === "object" || Array.isArray(payload) ? JSON.stringify(payload) : String(payload);
		const decode = option === 'decode';
		try {
			return decode
				? Buffer.from(content, 'base64')
				: Buffer.from(content).toString("base64");
		} catch(error){
			throw({ error });
		}
	},
});