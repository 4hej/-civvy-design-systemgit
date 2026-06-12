# Civvy — iOS App UI Kit

A high-fidelity, click-through recreation of the Civvy mobile app: an
Instagram-format civic feed where every post can carry a **civic action**
(pledge, match, vote) instead of just a like.

## Run it
Open `index.html`. It mounts inside an iOS device frame and is fully
interactive — switch feed tabs, like/save posts, take an action (watch the
progress bar logic), open the composer, browse Explore, and view a profile.

## Files
| File | Role |
|---|---|
| `index.html` | Orchestrator — loads the DS bundle + frame, wires tab navigation |
| `ios-frame.jsx` | Device bezel (starter component) |
| `Icons.jsx` | Lucide-style icon set → `window.CivvyIcons` |
| `data.jsx` | Sample civic content → `window.CivvyData` |
| `AppChrome.jsx` | `TopBar` + bottom `TabBar` → `window.CivvyChrome` |
| `PostCard.jsx` | Feed post unit (composes Avatar/Badge/Button) → `window.CivvyPostCard` |
| `FeedScreen.jsx` | Stories rail + feed |
| `ExploreScreen.jsx` | Search, impact topics, photo grid |
| `ComposeScreen.jsx` | Create-post flow with attachable civic action |
| `ActionScreen.jsx` | "Take Action" hub of live civic actions |
| `ProfileScreen.jsx` | Profile header, impact ledger, post grid |

## Composition
Screens compose the published Civvy components from
`window.CivvyDesignSystem_c7a08a` (`Button`, `IconButton`, `Avatar`, `Badge`,
`Card`, `Input`, `Switch`, `Tabs`) — they are **not** re-implemented here.

## What's intentionally faked
- Images are seeded photos from `picsum.photos` standing in for civic imagery.
- Counts/progress update locally on tap (no backend).
- Direct messages, comments threads, and auth are out of scope.
