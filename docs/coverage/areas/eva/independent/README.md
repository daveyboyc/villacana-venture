# Calle Eva independent check · #559

Reviewed detached `0f0be953dc82a58694b72a929ea6b8ea15343af3`, localhost port 4659. This is a documentation audit. The changed files against main are confined to Eva evidence. The same runtime serves before and after. The [submitted pairs](../README.md) include Base Layout and Details, daylight and golden views.

## Sources and comparison

I inspected the [six Elena views](../../../../reviews/elena-standard/standard.jpg) and these fourteen full-size repository photos before consulting the findings. [Photo index](../photos.md) links the originals. I also checked all 62 inventory dimensions and SHA-256 prefixes against local files. There are 61 images in the Eva brief plus the steps reference.

* [E2](desktop-E2.jpg) corresponds to IMG_2336 in lawn side, lantern, tree and tile band. The repeated hedge and smooth crown omit the wall climbers and tree structure visible in the photo. [E2A](desktop-E2A.jpg) shows the reverse. IMG_2504 and the closer IMG_2340 show a curved cap, notices, hedge, glazing and house beyond the open gate. The plain opening onto bare ground is a reproducible gap. [Base Details](../captures/E2A-details.jpg) retains a built backdrop.
* [E2D](desktop-E2D.jpg) shows the octagon transition, seat and grate. IMG_2732 has a complex painted panel and a grid cover. The model substitutes a diamond and slots. IMG_2727 also shows multiple covers and side drains. The seat itself should survive a repair.
* IMG_2249 shows a lamp, inset doors, bars, mat and patterned passage. Neither its far arch nor its pots identify that passage as the one explicitly signed Calle Alberto 22–40 in IMG_2792/2793. Keep the portal location, continuation and access unresolved. The red studded ramp and patterned floor in 2793 warrant more than a porch-only description.
* IMG_2248, 2549 and 2706 show west-lane planting, kerbs, a tree leaning over the path and a planted corner with a low bollard. IMG_2708 and 2710 face the pool from this side. IMG_2333 looks back at three white-edged stone risers beside a tiled ramp and an open gate. This is a distinct approach from E2A.

## Reproduction

`npm run audit:coverage -- --base /tmp/base551.json --area eva` validated the inputs. Parsing both JSON documents and comparing all fields yielded only the expected revision difference against [inventory.json](../inventory.json). The fingerprint starts `a05f7019a58f`. Reviewed parity is 0/59, public directions 0/6, destinations unassessed, seven edges of unknown access and 1,277 findings. The supplemental observations here do not change those grades.

[Observed poses and movement](observed.json) use metres, angles in degrees, vertical FOV, golden light and performance quality. Chromium ran the actual `/afterlight` page. I placed the camera independently for each test via the page's hero function. Each outbound and return pair used continuous player state. During input sampling I skipped intermediate GPU draws to keep software rendering tractable. Input, movement, collision, camera and region loading remained active. Captures use the restored renderer. This does not test frame rate or prove visual continuity during a transfer. Trace rows sample player X/Z, camera X/Y/Z, support, region and transfer state. The named endpoints include walkability. Keys W/S/A denote forward, reverse and left, with corresponding joystick directions on touch.

| View | Desktop 768 × 512 | Emulated touch 390 × 750 |
|---|---|---|
| East lawn · IMG_2336 | [E2](desktop-E2.jpg) | [E2](touch-E2.jpg) |
| East gate · IMG_2504 | [E2A](desktop-E2A.jpg) | [E2A](touch-E2A.jpg) |
| West drain · IMG_2708 | [W2](desktop-W2-2708.jpg) | [W2](touch-W2-2708.jpg) |
| West rise · IMG_2333 | [Ramp](desktop-ramp.jpg) | [Ramp](touch-ramp.jpg) |
| Adjoining square | [Picasso](desktop-Picasso.jpg) | [Picasso](touch-Picasso.jpg) |
| Lower path limit | [Patricia](desktop-Patricia.jpg) | [Patricia](touch-Patricia-limit.jpg) |

The west view is a useful negative control for the east gate sightline defect. A planted pool scene is visible beyond the opening, together with the grille, timber door and transverse drain in the lane. A test flagging both backgrounds as empty would give a false positive. The west hood and planting still lack the photographed relief and density.

## Travel

Desktop Shift plus movement keys on the lawn and west lane worked in both directions. The NW lateral probe at E2 stopped at 0.56 m. Its trace label `private` identifies the test direction only. The spur's access is unknown. The W2 SE wall stopped sideways travel at 0.77 m and permitted retreat. The Patricia approach stopped near (−163.38, 124.15), facing grass and wall after 5.05 m of a 7 m request. Reverse input returned to the lane. This does not establish a connection to Patricia.

The tiled side beside the stone flight rose from 0 to +0.507 m and returned to 0. The left hedge and flowering cover in IMG_2333 remain sparse. The eastern gate crossed and returned with a 0.06 m support difference. At Picasso the desktop trace recorded the same player coordinates (−55.72159, 48.33994) on both sides of the transfer. Support fell from +0.08619 to −0.56613 m, camera Y from 1.70622 to 1.05387 m. The reverse showed a similar rise. The change occurred during scene loading. Investigate the vertical datum before inferring any physical step.

The emulated touchscreen used Chromium touch events on the visible joystick. It reproduced both region crossings and returns, the Picasso discrepancy (about 0.65 m), the lawn and west lane movements, the blocked side probes and the east gate sightline defect. The first touch sample budget expired partway down the ramp and along the [Patricia approach](touch-Patricia.jpg). I retained these partial tests and repeated both pairs with longer holds. The ramp returned from +0.507 m to zero. The Patricia stop at (−163.36, 124.14) allowed retreat. No page errors or HTTP error responses were recorded.

**Verdict · pass the audit with open defects.** The report accurately distinguishes the missing view and incomplete passages from traversable sections. Base content survives unchanged. Feature parity remains unverified. Eva falls short of Elena in planting, recesses, fittings and views across joins. No placement, public-access or physical-phone approval.
