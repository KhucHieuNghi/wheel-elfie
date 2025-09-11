# Research: HTMX Testing

## Decision
We will use the standard browser testing tools to test the HTMX functionality. This includes using JavaScript to trigger events and inspect the DOM to verify the results.

## Rationale
HTMX is a library that enhances HTML. It does not have its own testing framework. Therefore, the best way to test it is to use the tools that are already available for testing web pages.

## Alternatives considered
- Using a testing framework like Selenium or Cypress. These are more complex than what is needed for this feature.
