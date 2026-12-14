![Verdigris Index title plate with an inked fern specimen on aged bronze](docs/hero.svg)

# Verdigris Index UI

Three browser-native controls from an imagined botanical cabinet. Drag the orbital index or use native radio keys to choose fern, ginkgo, or juniper. Open the separate annotation drawer to read provenance or a short observation without changing the selected specimen. The provenance tag editor adds, revises, and removes bounded labels on an engraved brass press.

| Control | Standalone demo | Package identity |
| --- | --- | --- |
| Specimen orbit | [orbit-index](orbit-index/index.html) | `@brajesh31-dev/verdigris-index-ui-orbit-index` |
| Annotation drawer | [specimen-label](specimen-label/index.html) | `@brajesh31-dev/verdigris-index-ui-specimen-label` |
| Provenance tags | [provenance-tags](provenance-tags/index.html) | `@brajesh31-dev/verdigris-index-ui-provenance-tags` |

## Run from source

```sh
python3 -m http.server 8080
```

Open `http://localhost:8080/`. To test an actual independent install without a registry, run `npm pack ./orbit-index` and install the resulting archive in a separate consumer. The package names describe local package identities, not live registry releases.

## Integrate

```html
<script type="module" src="./orbit-index/orbit-index.js"></script>
<verdigris-index></verdigris-index>
```

Listen for `verdigris-change` or set the `value` property directly. The new value is one of `fern`, `ginkgo`, and `sprig`. See [API and motion](docs/API.md), [accessibility](ACCESSIBILITY.md), [verification](docs/VERIFICATION.md), and the [integration index](llms.txt).

This is an illustrated collection interface, not botanical identification guidance. Original code and artwork by Brajesh Kumar under [MIT](LICENSE).
