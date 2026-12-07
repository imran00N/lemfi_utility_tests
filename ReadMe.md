# LemFi utility tests

[![Coverage Status](https://coveralls.io/repos/github/imran00N/lemfi_utility_tests/badge.svg?branch=main)](https://coveralls.io/github/imran00N/lemfi_utility_tests?branch=main)

Unit tests for the supplied JavaScript utility library, using a
LemFi-inspired money-transfer scenario.

The test suite covers 10 functions selected through MoSCoW
prioritization. The latest local run recorded 113 passing cases
and two skipped rounding cases linked to issue #3.

Coverage reporting includes all JavaScript files under src,
including functions deliberately excluded from testing.
The overall percentage therefore measures whole-library
coverage, not coverage of only the selected functions.

## Run locally

Install dependencies:

npm ci

Run tests:

npm test

Run tests with coverage:

npm run test:coverage