# ADR-0005: Stop work on Bootstrap compatibility

Date: 2026-10-01

## Status

Accepted

## Context and Problem Statement

At the start of the project we decided to keep as much as bootstrap compatibility possible behind a `$enable-bootstrap-compat` flag. The rationale was that some project might use external libraries relying on specific Bootstrap naming.

## Options

### Continue work on Bootstrap compatibility

*** Advantages ***
- Maintain compatibility

*** Disadvantages ***
- More and more our components differ from Bootstrap so it's harder

### Stop further work on Bootstrap compatibility

*** Advantages ***
- Less work
- We can get rid of all bootstrap compat documentation, specific code and release bundle in the future

*** Disadvantages ***
- We will lack compatibility with external libs for user

## Decision

Decided to stop work for now, as no users asked for external libraries compatibility, also Bootstrap v6 will be out soon and will break compatibility with said libraries and us.

## Consequences

- We will no longer add Bootstrap compat sections in documentation
- We will no longer use Bootstrap variables in our SCSS
- We will no longer add conditional $enable-bootstrap-compatibility sections in our SCSS and try to "OUDSify" Bootstrap components
- We might remove existing Bootstrap compat elements in a future release
