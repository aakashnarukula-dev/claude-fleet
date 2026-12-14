# Claude Fleet

Claude Fleet is a desktop app for running Claude Code sessions in isolated Git worktrees. Read the [fresh Mac installation guide](CLAUDE.md) and [README](README.md) for Node, Claude Code, and desktop prerequisites. From the root run `npm ci`, `npm run rebuild` to match Electron's native PTY ABI, then `npm start`. To build the desktop bundle, run `npm run dist`.

Verify a local start in a scratch repository. Load your Claude session through the supported sign-in and review any jobs or Git publishing actions before running them on a shared project.
