# Drag and Drop Portfolio

- [Original portfolio](https://mohamednavith.github.io/Navith-Portfolio/)
- [Interactive portfolio](https://mohamednavith.github.io/Navith-Portfolio-Drag-And-Drop/Drag%20And%20Drop/)

Use the brass grips to move any of the six sections, 19 project cards, five stat tiles, or 22 skills. Drag a skill into any of the four category lists. Select a grip to move an item by position using the keyboard or touch. **Arrange** provides a compact view of the entire section order.

Visitor changes reset on refresh. **Reset layout** restores the latest published order loaded by the page.

## Owner editing

1. Create a [GitHub fine-grained personal access token](https://github.com/settings/personal-access-tokens/new). Select the `Navith-Portfolio` repository and give the token **Contents** read and write permission.
2. Open the interactive portfolio and choose **Arrange → Owner sign in**. Enter the token on that page.
3. Rearrange the layout and choose **Arrange → Save layout**. The page commits [portfolio-order.json](portfolio-order.json) to the `drag-and-drop` branch. If the file changed since sign-in, sign out and sign in again before saving your draft.

The live editor keeps the token in memory for the current tab. GitHub Pages project sites under the same account share an origin, including browser storage. The local loopback preview offers an optional **Remember in this local browser** checkbox. Signing out clears it.

## Local preview

From the repository root on the `drag-and-drop` branch:

```powershell
python -m http.server 8781 --bind 127.0.0.1
```

Open the [local interactive portfolio](http://127.0.0.1:8781/Drag%20And%20Drop/). The variant uses the résumé, photos, and fonts from the repository’s `assets` directory. SortableJS is vendored with its MIT license so the page has no third-party script requests.

## Publishing

The original GitHub Pages site publishes from `Navith-Portfolio`’s `main` branch. [The interactive Pages repository](https://github.com/MohamedNavith/Navith-Portfolio-Drag-And-Drop) hosts the preview files and shared assets. On each live load, the preview reads the public JSON from this branch and uses the bundled JSON if that request fails. Owner saves need no separate site deployment.
