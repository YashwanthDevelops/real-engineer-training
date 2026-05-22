# TaskFlow network lab

From the repository root, run `node playground/server.mjs` and open http://127.0.0.1:4317/ in Edge or Chrome. No npm install required. Stop with Ctrl+C if started in a terminal. Restart after editing the source.

The lab runs on your computer. Select a scenario above the task list. Open the DevTools guide for browser instructions. Use fictional data. All tabs share the same temporary task list. Refresh keeps the list, restarting the server clears it. Reset restores two example tasks. Scenario selection is kept separately in localStorage under taskflow-mode.

## Mission 4

1. Open DevTools, select Network, enable Preserve log and filter to Fetch/XHR. Refresh.
2. In Normal, predict the result before adding a task. Record the method, path, status, request body and returned ID. Check the task off and find its ID after refresh.
3. Compare Timing for Normal and Slow save. Where did the additional time go?
4. Switch to Server error. Compare the Console, response body and draft. Retry in Normal.
5. Clear the network panel and try Mystery. Record what the interface says, what the server says and what remains after refresh. Explain which evidence you trust.

## Transfer to a real project

Pick a development copy of an app you own. Start with a read-only list view. Trace a single request and identify the component that displays its result. Share only the method, sanitized path, status and timing. Keep cookies, tokens and private payloads out of notes.

## Optional browser check

With the server running, Microsoft Edge installed and Python Playwright available, run `python playground/check.py`. The check resets the task list. It tests the guide, fonts, request log and all four scenarios in Edge. It checks for horizontal overflow at 1280, 375 and 320 pixels.
