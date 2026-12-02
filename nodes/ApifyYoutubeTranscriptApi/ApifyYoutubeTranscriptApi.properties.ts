import { IExecuteFunctions, INodeProperties, NodeOperationError } from 'n8n-workflow';

function getFixedCollectionParam(
	context: IExecuteFunctions,
	paramName: string,
	itemIndex: number,
	optionName: string,
	transformType: 'passthrough' | 'mapValues',
): Record<string, any> {
	const param = context.getNodeParameter(paramName, itemIndex, {}) as { [key: string]: any[] };
	if (!param?.[optionName]?.length) return {};

	let result = param[optionName];
	if (transformType === 'mapValues') {
		result = result.map((item: any) => item.value).filter((value: any) => value !== '');
	}
	return result.length ? { [paramName]: result } : {};
}

function getJsonParam(context: IExecuteFunctions, paramName: string, itemIndex: number): Record<string, any> {
	try {
		const rawValue = context.getNodeParameter(paramName, itemIndex);
		if (typeof rawValue === 'string' && rawValue.trim() === '') {
			return {};
		}
		return { [paramName]: typeof rawValue === 'string' ? JSON.parse(rawValue) : rawValue };
	} catch (error) {
		throw new NodeOperationError(
			context.getNode(),
			`Invalid JSON in parameter "${paramName}": ${(error as Error).message}`,
			{ itemIndex },
		);
	}
}

function getOptionalParam(context: IExecuteFunctions, paramName: string, itemIndex: number): Record<string, any> {
	const value = context.getNodeParameter(paramName, itemIndex);
	return value !== undefined && value !== null && value !== '' ? { [paramName]: value } : {};
}

export function buildActorInput(context: IExecuteFunctions, itemIndex: number): Record<string, any> {
	return {
		// Video URLs/IDs (video_urls)
		...getFixedCollectionParam(context, 'video_urls', itemIndex, 'values', 'mapValues'),
		// Preferred language (language)
		...getOptionalParam(context, 'language', itemIndex),
		// Proxy Configuration (proxyConfiguration)
		...getJsonParam(context, 'proxyConfiguration', itemIndex),
	};
}

const authenticationProperties: INodeProperties[] = [
	{
		displayName: 'Authentication',
		name: 'authentication',
		type: 'options',
		options: [
			{
				name: 'API Key',
				value: 'apifyApi',
			},
			{
				name: 'OAuth2',
				value: 'apifyOAuth2Api',
			},
		],
		default: 'apifyApi',
		description: 'Choose which authentication method to use',
	},
];

export const actorProperties: INodeProperties[] = [
  {
    "displayName": "Video URLs/IDs",
    "name": "video_urls",
    "description": "YouTube video URLs or IDs. Supports youtube.com/watch?v=, youtu.be/, /shorts/, /embed/, /live/ links and plain 11-character IDs like 2IK3DFHRFfw.",
    "required": true,
    "default": {},
    "type": "fixedCollection",
    "typeOptions": {
      "multipleValues": true
    },
    "options": [
      {
        "name": "values",
        "displayName": "Values",
        "values": [
          {
            "displayName": "Value",
            "name": "value",
            "type": "string",
            "default": "",
            "placeholder": "https://www.youtube.com/watch?v=2IK3DFHRFfw"
          }
        ]
      }
    ]
  },
  {
    "displayName": "Preferred language",
    "name": "language",
    "description": "Language code you want (e.g. en, es, vi). Prefers manual captions over auto-generated ones; if unavailable, falls back to the video's default transcript and lists all available codes in availableLanguages.",
    "required": false,
    "default": "",
    "placeholder": "en",
    "type": "string"
  },
  {
    "displayName": "Proxy Configuration",
    "name": "proxyConfiguration",
    "description": "RESIDENTIAL proxies are enabled by default because YouTube blocks most datacenter IPs. Disabling the proxy usually makes requests fail with \"Sign in to confirm you're not a bot\".",
    "required": false,
    "default": "{\"useApifyProxy\":true,\"apifyProxyGroups\":[\"RESIDENTIAL\"]}",
    "placeholder": "{\"useApifyProxy\":true,\"apifyProxyGroups\":[\"RESIDENTIAL\"]}",
    "type": "json"
  }
];

export const properties: INodeProperties[] = [...actorProperties, ...authenticationProperties];
