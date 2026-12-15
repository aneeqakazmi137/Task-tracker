# Task Tracker

A compact desktop task widget built with Electron. It stays on top of your screen with a small, modern interface for quickly adding and completing tasks.

## Features

- Add, complete, and delete tasks
- Mark tasks as urgent
- Persistent task storage in the browser local storage
- Compact, always-on-top desktop window

## Requirements

- Windows 10 or later
- Node.js 18 or later

## Install from GitHub

Git is required only when installing with the cloning method below.

```powershell
git clone https://github.com/aneeqakazmi137/Task-tracker.git
cd Task-tracker\todo-widget
npm install
npm start
```

For easy Windows startup, double-click `todo.vbs`.

## Project Structure

- `todo-widget/` — Electron desktop application
- `todo.vbs` — Windows launcher that starts the app without showing a terminal

## Network Deployment

The VBScript launcher uses a local project path. To use the app on multiple computers, first clone this repository on each computer, install dependencies, and update `todo.vbs` if the project folder location differs.

For a shared network-folder setup:

1. Clone or copy `Task-tracker` to an accessible network location.
2. Place `todo.vbs` on each user's Desktop.
3. Update the path in `todo.vbs` to match the network or local project location.
4. Run `npm install` once on each computer or from a synchronized local copy.

For a simpler production installer, package the app with Electron Builder and distribute the generated Windows installer through GitHub Releases.
