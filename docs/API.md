# API and motion

`<verdigris-index>` presents three native radio options: fern, ginkgo, juniper. Its `value` property reads the stable category ID, which is one of `fern`, `ginkgo`, or `sprig`. Assigning a valid ID changes the displayed selection without emitting an event; invalid IDs are ignored. Committed user changes dispatch one bubbling, composed `verdigris-change` with `event.detail.value`.

The drag surface captures the active pointer. A horizontal move first previews the card orbit; releasing after the threshold commits the neighboring specimen, with wraparound. Releasing short of the threshold, pressing Escape, or losing/cancelling contact returns the orbit to its selected state without emitting an event. The winning card takes the shallowest path before resting. Under reduced motion a drag can still choose the neighboring option, but the art doesn't move until the final state.

`<verdigris-label>` uses native details and summary. Provide `slot="heading"` for the label and ordinary child content for the note. The annotation drawer does not change specimen selection; if desired, bind its text to the event from the orbit in the host application.

## Provenance tags

`<verdigris-tags>` renders a native input form and list with named Edit and Remove buttons. The default example labels are Field notebook and Cabinet A. Its `value` is a defensive string-array copy; assigning an array replaces it without emitting. Both pathways trim and normalize labels, limit each to 36 characters, and suppress case-insensitive duplicates. A specimen can hold up to eight labels.

An accepted user change sends one bubbling, composed `verdigris-tags-change` event with `detail.operation` (`add`, `edit`, or `remove`) and a `detail.tags` array. Canceled, invalid and no-op edits emit nothing. Enter saves an edit, while Escape cancels and returns focus to that row. Removing a row moves focus to an appropriate remaining Remove button or to the entry field. Neither the sample strings nor the SVG engraving are a persistent data store.
