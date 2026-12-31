# n8n node: YouTube Transcript API

Need to grab the words from YouTube videos? YouTube Transcript API is here to help! It's easy to use and gets the job done, plus it gives you some extra info too. Go ahead and try it!

This community node runs the [YouTube Transcript API](https://apify.com/novi/youtube-transcript-api?fpr=7hce1m) Actor on [Apify](https://apify.com?fpr=7hce1m) and
returns its results to your workflow, one n8n item per result. It also works as a tool for the n8n
AI Agent.

## Installation

1. In n8n, go to **Settings > Community Nodes**.
2. Select **Install**, enter `n8n-nodes-youtube-transcript-scraper` and confirm.

For self-hosted n8n you can also run `npm install n8n-nodes-youtube-transcript-scraper` in your n8n custom nodes folder.
See the [n8n community nodes docs](https://docs.n8n.io/integrations/community-nodes/installation/).

## Credentials

You need an [Apify account](https://console.apify.com/sign-up?fpr=7hce1m). In the node, pick one of:

- **API Key**: paste your token from [Apify Console > Settings > API & Integrations](https://console.apify.com/settings/integrations).
- **OAuth2**: sign in with Apify (n8n cloud).

The Actor is billed to your Apify account. See the pricing on the [Actor page](https://apify.com/novi/youtube-transcript-api?fpr=7hce1m).

## Parameters

Only the fields you fill in are sent to the Actor; empty fields use the Actor's own defaults.

| Parameter | Type | Default | Description |
|---|---|---|---|
| **Video URLs/IDs** (required)<br>`video_urls` | List |  | YouTube video URLs or IDs. Supports youtube.com/watch?v=, youtu.be/, /shorts/, /embed/, /live/ links and plain 11-character IDs like 2IK3DFHRFfw. |
| **Preferred language**<br>`language` | Text |  | Language code you want (e.g. en, es, vi). Prefers manual captions over auto-generated ones; if unavailable, falls back to the video's default transcript and lists all available codes in availableLanguages. |
| **Proxy Configuration**<br>`proxyConfiguration` | JSON | `{"useApifyProxy":true,"apifyProxyGroups":["RESIDENTIAL"]}` | RESIDENTIAL proxies are enabled by default because YouTube blocks most datacenter IPs. Disabling the proxy usually makes requests fail with "Sign in to confirm you're not a bot". |

## Output example

Each dataset item becomes one n8n item. A shortened example (the real items have more fields):

```json
{
  "videoId": "qYNweeDHiyU",
  "url": "https://www.youtube.com/watch?v=qYNweeDHiyU",
  "title": "AI, Machine Learning, Deep Learning and Generative AI Explained",
  "channelName": "IBM Technology",
  "channelId": "UCKWaEZ-_VweaEx1j62do_vQ",
  "channelUrl": "https://www.youtube.com/channel/UCKWaEZ-_VweaEx1j62do_vQ",
  "availableLanguages": [
    "en",
    "en-US"
  ],
  "language": "en-US",
  "transcripts": [
    {},
    {}
  ]
}
```

## How it works

The node starts a run of the Actor with your parameters, waits for it to finish, and returns the
items of the run's dataset. If the run fails without producing any items, the node throws an error
with the run's status message (enable **Continue On Fail** to keep the workflow going).

## Changelog

- **0.1.1** (2026-12-31): fix the credential test, which called a non-existent Apify endpoint.
- **0.1.0** (2026-12-02): first release.

## Links

- [Actor on Apify Store](https://apify.com/novi/youtube-transcript-api?fpr=7hce1m)
- [Apify integration with n8n](https://docs.apify.com/platform/integrations/n8n)
- [Report an issue](https://apify.com/novi/youtube-transcript-api/issues)

## License

[MIT](LICENSE.md)
