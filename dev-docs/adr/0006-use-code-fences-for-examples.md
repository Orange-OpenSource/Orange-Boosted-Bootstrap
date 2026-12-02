# ADR-0006: Use code fences for examples

Date: 2026-11-06

## Status

Accepted

## Context and Problem Statement

In our component examples and code excerpt we use either the Astro components `<Example>` and `<Code>` or native markdown code fences (marked by backticks). With Astro components we lack syntax highlighting in VSCode and on Github, also it might be harder for agents to "read" the MDX. Code fences lack the feature to have a11y label for the "Copy to clipboard" button so we need to rewrite those in any case.

## Options

### Use `<Code>` and `<Example>` everywhere

*** Advantages ***
- Less work
- We can get rid of all bootstrap compat documentation, specific code and release bundle in the future

*** Disadvantages ***
- Less readable
- Need to rewrite existing code fences to `<Code>` instances to add buttons labels

### Use code fences everywhere

*** Advantages ***
- More legible
- More agent-friendly

*** Disadvantages ***
- Necessitate to do some work so we can add metadata to code fences (buttons labels...)
- Necessitate to re-write most of our examples

## Decision

Decided to use code fences everywhere as it will be much more readable.

## Consequences

We need to create a skill to help with updates.
We need to update existing examples.
We need to use code fences with appropriate metadata for all new examples.
