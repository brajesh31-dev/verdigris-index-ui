# API and motion

`<verdigris-index>` presents three native radio options: fern, ginkgo, juniper. Its `value` property reads the stable category ID, which is one of `fern`, `ginkgo`, or `sprig`. Assigning a valid ID changes the displayed selection without emitting an event; invalid IDs are ignored. Committed user changes dispatch one bubbling, composed `verdigris-change` with `event.detail.value`.

The drag surface captures the active pointer. A horizontal move first previews the card orbit; releasing after the threshold commits the neighboring specimen, with wraparound. Releasing short of the threshold, pressing Escape, or losing/cancelling contact returns the orbit to its selected state without emitting an event. The winning card takes the shallowest path before resting. Under reduced motion a drag can still choose the neighboring option, but the art doesn't move until the final state.

`<verdigris-label>` uses native details and summary. Provide `slot="heading"` for the label and ordinary child content for the note. The annotation drawer does not change specimen selection; if desired, bind its text to the event from the orbit in the host application.
