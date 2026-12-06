# LemFi utility tests

[![Coverage Status](https://coveralls.io/repos/github/imran00N/lemfi_utility_tests/badge.svg?branch=main)](https://coveralls.io/github/imran00N/lemfi_utility_tests?branch=main)

Unit tests for the supplied JavaScript utility library, using a
LemFi-inspired money-transfer scenario.

Coverage includes the entire source library. Testing is limited
to the 10 functions selected through MoSCoW prioritization;
tests for the remaining selected functions are still being added.

## Run locally

Install dependencies:

npm ci

Run tests:

npm test

Run tests with coverage:

npm run test:coverage