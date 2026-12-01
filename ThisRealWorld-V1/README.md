# ThisRealWorld™ — V1.1: First Sight / deployment repair
Just this. Only this. / Wonder is better shared.

A private, experimental iPhone Safari web app. No dependencies or build step. Native iOS distribution is not included. Preview locally before enabling paid AI.

## Deploy on Netlify

**Mac quick deployment:** unzip the full package, open `DEPLOY-TO-NETLIFY.command` (or run `bash DEPLOY-TO-NETLIFY.command` in Terminal). Sign in if prompted, select the existing ThisRealWorld project, and publish. If you use Git instead, upload the files at this ZIP’s root, with `netlify.toml` and `public` at the repository root. Do not upload an enclosing folder.

**404 repair:** the publish directory must be `public`, which contains `index.html`. For a complete working AI companion use CLI or Git deployment so the session function is deployed as well.
1. Unzip, create a private GitHub repository, and upload the contents of this folder (netlify.toml at its root). Connect the repository to a new Netlify project. Use no build command, publish `public`, functions `netlify/functions` (configured in netlify.toml). Alternatively, use Netlify CLI from this folder: `npx netlify-cli deploy --prod` (sign in and create/link a project first). Static drag-and-drop of public alone will not deploy the server function.
2. In Netlify project configuration > Environment variables, set `OPENAI_API_KEY` to your existing API key, and `EXPLORE_PASSCODE` to a strong unique secret of at least 12 characters (prefer 24+ random characters). Functions scope if available. Optional `REALTIME_MODEL` defaults to `gpt-realtime-2.1-mini`. Redeploy after configuration. Never commit secrets or paste them into chat.
3. Open the HTTPS URL in iPhone Safari. Tap Explore the world, grant camera permission. Enter your private passcode and tap Invite AI companion, then grant mic permission. Speak naturally. Tap Look here to send a fresh frame and ask for a comment. Curiosity is opt-in; it attempts brief unsolicited observations when scenes change and conversation is quiet. It may not always choose to stay silent.
4. End exploration stops all tracks and closes the call. The prototype also stops when the page is hidden, and automatically ends after five minutes of connected time. Safari's Share > Add to Home Screen installs a shortcut. Test this separately; iOS behavior varies. Do not use while driving or walking distracted.

## Privacy and cost
Camera preview is local until connecting. During connection, microphone audio and selected 640px JPEG frames go to OpenAI for processing. No persistent journal or recording in this app. Provider retention and usage policies apply. Do not capture people without permission. Mic mute disables the outgoing audio track; it does not disable the camera. End exploration disables both. Use a dedicated API project and configure usage alerts/limits as available; billing is separate from ChatGPT. The five-minute timer is a client-side guard, not a guaranteed server-side spending cap. The endpoint is protected by a shared passcode, not production authentication or distributed rate limiting. Never publish the passcode or use this version as a public multi-user service.

## Local preview
`python3 -m http.server 8080 --directory public` then http://localhost:8080 (camera preview only). To test full stack use Netlify CLI `npx netlify-cli dev` and set environment variables securely. iPhone requires HTTPS for camera/mic; a plain HTTP LAN IP will not work.

## Verification / limitations
JavaScript syntax checks and mocked endpoint tests can run without a key. Actual API call, audio playback and camera permissions must be tested on a real iPhone with your account. The model receives snapshots, not video, and may misinterpret a scene. No background exploration or Continuity Engine in this release. No Scottish custom voice yet; built-in Marin voice selected. Default sampling only sends changed scenes, approximately every 12 seconds; Look here forces a fresh frame. Curiosity uses a simple pixel-change and idle heuristic, not semantic novelty detection. Real-world testing will determine its timing and reliability.

References: https://developers.openai.com/api/docs/guides/voice-webrtc ; https://developers.openai.com/api/docs/guides/realtime-conversations ; https://docs.netlify.com/build/functions/environment-variables/
