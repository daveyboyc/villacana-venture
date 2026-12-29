# Git pathspecs for npm run prebuild. Keep authored photos, measurements,
# placement reviews and reference-pack snapshots outside this list.
shared_evidence=(
  refs/
  public/photos-ref/{assignments,evidence-graph}.json
  public/{reference-index,path-network,photo-loop,confidence,scorecard,photo-map,patio-walls}.json
  public/path-network/
  public/reference-packs/{schema.json,rollout.json,index.html,templates/}
  'public/reference-packs/*/pack.json'
  'public/reference-packs/*/index.html'
  'public/reference-packs/*/checklist.csv'
  'public/reference-packs/*/*.svg'
  docs/reference-packs/rollout.md
  'docs/reference-packs/*-inventory.md'
)
