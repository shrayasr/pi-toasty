# @shrayasr/pi-toasty

Desktop toast notifications for [pi](https://www.npmjs.com/package/@mariozechner/pi-coding-agent) when the agent finishes and is ready for input.

## What it does

This package installs a pi extension that:

- listens for `agent_end`
- waits until pi is idle and has no pending messages
- shows a desktop notification via the `toasty` CLI
- includes the current project name in the message

Example notification:

- title: `Pi`
- message: `Ready for input — MyProject`

## Requirements

This package shells out to a `toasty` executable:

- `toasty` must be installed separately: [shanselman/toasty](https://github.com/shanselman/toasty)
- `toasty` must be available on your `PATH`

If `toasty` is missing or cannot be started, the extension fails silently and pi continues normally.

## Install

Global install:

```bash
pi install npm:@shrayasr/pi-toasty
```

Project-local install:

```bash
pi install -l npm:@shrayasr/pi-toasty
```

Try without installing permanently:

```bash
pi -e npm:@shrayasr/pi-toasty
```

## Remove

```bash
pi remove npm:@shrayasr/pi-toasty
```

## Development

Run this package locally with pi:

```bash
pi -e .
```

## Publish

```bash
npm publish
```

## Files

- `extensions/toasty.ts` - the pi extension
- `package.json` - pi package manifest

## License

MIT
