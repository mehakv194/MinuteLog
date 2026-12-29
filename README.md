# MinuteLog

Find the moment a decision changed across recurring meetings. Search by speaker or topic, then check the timestamp and surrounding lines before acting on a quote.

## Try it locally

[Download the source ZIP](https://github.com/mehakv194/MinuteLog/archive/refs/heads/main.zip), extract it and open **index.html** in Chrome. Keep the **src** folder beside it. No installation or API key is needed.

1. Search **sample A** in the two fictional meetings. Wednesday’s literal match comes first. Monday’s **Product A** appears as a related term.
2. Open **View in context** to read the neighbouring lines.
3. Select **Open TXT files** to replace the demo with one or more UTF-8 transcripts. Each file represents one meeting. Use one utterance per line.

```text
[00:13] Priya: Product A needs a blue sleeve.
[00:28] Dev: I will check the dimensions.
```

The browser keeps the session in memory. Refreshing clears it. Speaker names are supplied by the transcript and may be wrong. Missing labels appear as **Unknown**. The starter has one explicit product/sample alias. It does not identify voices, record calls or run an AI model.

## Development

```sh
git clone https://github.com/mehakv194/MinuteLog.git
cd MinuteLog
node --test
```

Use Node.js 24 for tests. The browser UI lives in [index.html](index.html). [src/search.js](src/search.js) parses passages and ranks hits. [Tests](tests/search.test.js) check attribution, source wording and retrieval. GitHub Actions runs them on pushes and pull requests.

For changes, create a branch, add a fictional test case and open a pull request. Keep real transcripts, participant details, audio and credentials out of commits, screenshots and issues. Store private files outside the checkout.

## Roadmap

- [Integrate the existing prototype and Chrome extension](https://github.com/mehakv194/MinuteLog/issues/1) for opt-in Google Meet capture.
- [Evaluate speaker attribution](https://github.com/mehakv194/MinuteLog/issues/2) on short English calls, with an explicit review step before assigning tasks.
- [Compare retrieval methods](https://github.com/mehakv194/MinuteLog/issues/3) using the same questions and expected passages.

Longer term, evaluate offline transcription and Hindi support while keeping basic search available without a network.
