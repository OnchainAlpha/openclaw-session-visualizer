# OpenClaw session visualizer by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/openclaw-session-visualizer/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Compare four OpenClaw session scopes on a fictional inbox. See what changes when two accounts receive messages from the same sender ID.

![OpenClaw session visualizer showing the sample session groups](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20openclaw-session-visualizer) and mention `openclaw-session-visualizer`.

## Try the example

Messages #1, #3 and #5 have the same channel and sender ID. The default example groups those messages together. Choose Account, channel and sender to separate #3. Choose Single session to combine all six.

Labels illustrate grouping within one agent. They omit identity links, session resets and actual storage keys. Names stand in for sender IDs.

This independent example uses fictional data and runs entirely in your browser. It has no affiliation with OpenClaw and never reads a real workspace. See the [OpenClaw documentation](https://docs.openclaw.ai/concepts/session) for the full behavior.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/openclaw-session-visualizer/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("per-channel-peer").count); // 4
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
