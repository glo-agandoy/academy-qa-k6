# 📊 k6 Load Testing – User Guide

This project contains a **load testing script with k6**.
The objective is to evaluate **performance, stability, and errors** under progressive load.

---

Before starting, run the command npm i to install the dependencies of the project. Remember to run this command in the same directory as the package.json file.

## 🧰 Requirements

- **k6** installed
  - macOS (Homebrew):

```bash
brew install k6
```

- Windows (Chocolatey):

```powershell
choco install k6
```

Verify installation:

```bash
k6 version
```

---

## 🌍 Environment variables (native k6 format)

k6 **does not use `.env` files natively**. Variables are read directly from the system using `__ENV`.

### macOS / Linux

```bash
export BASE_URL=http://localhost:3001/
```

---

### Windows

#### PowerShell

```powershell
$env:BASE_URL=‘http://localhost:3001/’
```

#### CMD

```cmd
set BASE_URL=http://localhost:3001/
```

---

## ▶️ How to run the test

From the folder where the file is located (for example, `NAME_OF_MY_TEST.js`):

```bash
k6 run NAME_OF_MY_TEST.js
```

Run with report

```bash
k6 run --out json=report.json NAME_OF_MY_TEST.js
```

k6 will display the following on the console:

- performance metrics
- response times
- errors
- threshold validation

If any **threshold is not met**, the test will fail.

---

## ⚙️ Basics of K6

### Const & Function

```js
export const options = {...};
```

Is used to define test configurations in k6. This object allows you to customise how the script will run, including the number of virtual users, the duration of the test, thresholds, and other parameters.
| Property | Description |
|------------|------------------------------------------------------------------|
| vus | Number of virtual users that will run simultaneously. |
| duration | Total time the test will last. |
| stages | Allows you to define a scaling of users over time (ramp-up/ramp-down). |
| thresholds | Definition of success or failure metrics for the test. |
| tags | Allows you to tag requests to filter them in the results. |

```js
export default function () {...}
```

This line defines the main test function, which is what each virtual user will execute during the load test. It is the logic that you want to be repeated under the number of virtual users defined in options.

### 📦 Imports

```js
import http from “k6/http”;
import { check, sleep } from “k6”;
import { randomString } from “https://jslib.k6.io/k6-utils/1.4.0/index.js”;
```

- `http`: allows you to make HTTP requests
- `check`: validates responses
- `sleep`: simulates user wait time
- `randomString`: generates unique data to avoid collisions

---

## 🧪 Type of test

This script corresponds to a:

- ✅ **Load Test** (progressive load)
- Be careful not to confuse it with:
  - Spike Test (increasing `startVUs`)
  - Soak Test (long stage)

---

## 📌 Best practices

- Do not hardcode secrets
- Use environment variables (`__ENV`)
- Validate responses with `check`
- Simulate real pauses (`sleep`)

---

## 📚 Resources

- [Official K6 documentation](https://k6.io/docs/)
- [Official Grafana documentation](https://grafana.com/docs/k6/)
- [YouTube](https://www.youtube.com/watch?v=JiJB2BWuFM8)
- [Udemy](https://globant.udemy.com/course/k6-load-testing-performance-testing)

---
