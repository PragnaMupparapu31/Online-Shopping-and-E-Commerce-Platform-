# Verification results

## Automated checks

| Check | Result |
|---|---|
| Student Service Maven tests | 8 passed |
| Course Service Maven tests | 1 passed |
| Marks Service Maven tests | 2 passed |
| Monolith Maven tests | 1 passed |
| Eureka and Gateway Maven builds | Maven test phase completed |
| React utility tests | 4 passed |
| React production build | Passed |
| Angular form validation tests | 2 passed |
| Angular production build | Passed |
| TypeScript build and example | Passed |
| Node.js HTTP example | Returned 200 and the sample student array |
| Maven POM and JSON configuration parsing | Passed |
| Docker Compose configuration | Validated |

The Maven tests use H2. The live demonstration also ran MySQL and Kafka in Docker and started all five Spring applications on separate local ports. It verified MySQL persistence, gateway routing, Kafka notifications and marks creation, Feign lookup, circuit-breaker fallback, OPEN state and recovery to CLOSED. See [the recorded results](../artifacts/live-demo/results.txt) and [screenshots](screenshots/).

The browser check exposed a missing Angular root selector, which was corrected. The Angular dashboard then loaded the same MySQL-backed student records as React.

## Reproduce

Use [TESTING.md](../TESTING.md) to start the services. In the React directory run `npm test` and `npm run build`. In the Angular directory run `npm test` and `npm run build`. The Angular test script uses Node's TypeScript stripping option, available in recent Node 22 releases and later.
