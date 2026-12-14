![Verdigris Index title plate with an inked fern specimen on aged bronze](docs/hero.svg)

# Verdigris Index UI

Three browser-native controls from an imagined botanical cabinet. Drag the orbital index or use native radio keys to choose fern, ginkgo, or juniper. Open the separate annotation drawer to read provenance or a short observation without changing the selected specimen. The provenance tag editor adds, revises, and removes bounded labels on an engraved brass press.

[Live gallery](https://brajesh31-dev.github.io/verdigris-index-ui/) · [Architecture](docs/ARCHITECTURE.md) · [Accessibility](ACCESSIBILITY.md) · [Release checks](RELEASE.md)

## Contents

- [Controls](#controls)
- [Run from source](#run-from-source)
- [Integrate](#integrate)
- [Install from GitHub Packages](#install-from-github-packages)
- [Artwork notice](NOTICE)

## Controls

| Control | Standalone demo | Package identity |
| --- | --- | --- |
| Specimen orbit | [orbit-index](orbit-index/index.html) | `@brajesh31-dev/verdigris-index-ui-orbit-index` |
| Annotation drawer | [specimen-label](specimen-label/index.html) | `@brajesh31-dev/verdigris-index-ui-specimen-label` |
| Provenance tags | [provenance-tags](provenance-tags/index.html) | `@brajesh31-dev/verdigris-index-ui-provenance-tags` |

## Run from source

```sh
python3 -m http.server 8080
```

Open `http://localhost:8080/`. To test an actual independent install without a registry, run `npm pack ./orbit-index` and install the resulting archive in a separate consumer. Local packing does not verify a hosted registry version.

## Integrate

```html
<script type="module" src="./orbit-index/orbit-index.js"></script>
<verdigris-index></verdigris-index>
```

Listen for `verdigris-change` or set the `value` property directly. The new value is one of `fern`, `ginkgo`, and `sprig`. See [API and motion](docs/API.md), [accessibility](ACCESSIBILITY.md), [verification](docs/VERIFICATION.md), and the [integration index](llms.txt).

## Install from GitHub Packages

Configure the `@brajesh31-dev` scope for the GitHub registry and authenticate before installing, then import the module in the browser. The examples below target GitHub Packages, not npmjs.com.

~~~sh
npm install @brajesh31-dev/verdigris-index-ui-orbit-index
npm install @brajesh31-dev/verdigris-index-ui-specimen-label
npm install @brajesh31-dev/verdigris-index-ui-provenance-tags
~~~

Install `@brajesh31-dev/verdigris-index-ui` instead to register all three. When using a server-rendered app, defer imports until the browser handles registration.

This is an illustrated collection interface, not botanical identification guidance. Original code and artwork by Brajesh Kumar under [MIT](LICENSE).
