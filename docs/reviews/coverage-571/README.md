# Area status while walking · #571

[Issue](https://github.com/daveyboyc/villacana-venture/issues/571) · [Review](https://github.com/daveyboyc/villacana-venture/pull/705) · [H15](https://daveyboyc.github.io/villacana-venture/afterlight?cam=H15)

Open Camera & light and enable **Show area status and map links**. Choose Access or Finish to inspect the corresponding layer. Return to walk, Close map and Escape dismiss the map. The display starts off, persists with the camera settings and stays hidden for notes, the replay notice and HUD-off captures.

Location uses the existing four-metre scorecard grid. The label changes a quarter metre inside the next cell so it stays steady near a boundary. It describes an approximate area, not permission to enter. Colour and text come from [the coverage map](../coverage-570/README.md). Stale results stay unverified on both layers. Outside the grid or with unavailable data, neither link guesses an area.

## Reproduce

Start Vite. Set PLAYWRIGHT_CHROMIUM_EXECUTABLE and CHROMIUM to local Chromium paths when using a system installation. HALF_RES=1 halves the render dimensions while preserving the viewport and input scale. SHOTS selects a local capture directory.

~~~sh
node scripts/dashboard-hud-states.mjs http://127.0.0.1:4572/
node scripts/dashboard-hud.mjs http://127.0.0.1:4572/ keys
node scripts/dashboard-hud.mjs http://127.0.0.1:4572/ touch
~~~

At [IMG_2331](../../../public/photos-ref/IMG_2331.jpg), H15 faces the entrance from Calle Elena to Middle Pool. The independent [clean view](independent/clean-H15.jpg) retains the stone fork, water and lawn. Glass and step support remain unresolved. Start at (−138.37, 82.54), yaw 145°, pitch −6°, Performance at midday. Compare the link destination, pose before and after opening the map, Note capture and cancellation, saved preference after reload, outward and return walks and HUD-off frame.

| Evidence | Keyboard | Touch emulation |
|---|---|---|
| Access at Elena | [Map](independent/desktop-access.jpg) | [Map](independent/touch-access.jpg) |
| Finish at Middle Pool | [Map](independent/desktop-finish.jpg) | [Map](independent/touch-finish.jpg) |
| Back on Elena | [Walk](independent/desktop-returned.jpg) | [Walk](independent/touch-returned.jpg) |
| Note | [Open](independent/desktop-note.jpg) · [Cancel](independent/desktop-after-note.jpg) | [Open](independent/touch-note.jpg) · [Cancel](independent/touch-after-note.jpg) |

The independent 912 × 528 keyboard walk entered Middle Pool at z 84.29 and returned to Elena at 83.60. At 390 × 844 the stick crossed at 84.27 and 83.67. Opening and returning from the map preserved position and heading. A physical phone was not measured. The [simulated current-data check](independent/current.log) exercises incomplete evidence without publishing a new grade.

The first walk harness expected the reverse walk to pass within 20 cm of its start. Collision sliding missed that point by 34 cm at H15 and 88 cm at [H12](keys-H12.json), although both returned to the starting area. The H12 trace includes the extra distance walked while waiting for that condition. The repeatable test uses H15 for both inputs, stops by distance along the lane and checks lateral error separately. The map return still requires identical player coordinates and angles.

## Clearance and controls

Two short portrait cases exposed Note overlap while designing the display. A narrower badge keeps the Note column free. At 568 × 320 the original [disabled layout](independent/patch-false.jpg) has an overlap between Saved Notes and Hurry. With the area display [enabled](independent/patch-true.jpg), Hurry sits beside Crouch. See [inset checks](independent/confirm.log). No camera or movement change is needed.

The independent [control poses](independent/controls.log) match the [Elena references](../coverage-570/README.md#elena-controls). Inspect [H1](independent/clean-H1.jpg), [H9](independent/clean-H9.jpg), [H2](independent/clean-H2.jpg), [H12](independent/clean-H12.jpg), [H11](independent/clean-H11.jpg) and [H6](independent/clean-H6.jpg). Patterned tile, doors, risers, red ramp, lamp and name tiles remain visible. No placement or area grade changes.

See the [desktop log](independent/desktop.log), [touch log](independent/touch.log) and [forced offline state](independent/desktop-offline.jpg). A deliberate HTTP 503 left the setting checked but removed map links and displayed Unknown area. The unassigned test camera in the desktop log actually belongs to Barraka Beach. Use the simulated empty cell and 503 as the negative controls. The [door approach](independent/desktop-door-stop.jpg) checks the area label only.

The detached reviewer approved runtime 1a76b3ad and the short-landscape stylesheet in 4030663d. The test-only current ratings and unavailable data cases are separate from the production register.
