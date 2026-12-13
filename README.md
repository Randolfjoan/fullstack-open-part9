# Full Stack Open — Part 9 "TypeScript" (exercises 9.1–9.30)

Solutions for the TypeScript part of the [Full Stack Open](https://fullstackopen.com/en/part9)
course, written from the official course material and verified against the **official
autograding suites** that ship with the course.

Everything in this repository is written in TypeScript, lints with **zero warnings**,
compiles with **strict** `tsc`, and is verified by a **local** verifier
(`node verify.mjs`) that runs the official test suites end to end.

---

## The exercises (transcribed from the official course material)

The statements below are transcribed from the official source
(`fullstack-hy2020/fullstack-hy2020.github.io`, branch `source`, `src/content/9/en/part9*.md`).
The official material numbers the last Patientor steps as 9.29 and 9.30.

### 9.1 Body mass index

> Create the code of this exercise in the file *bmiCalculator.ts*. Write a function *calculateBmi*
> that calculates a BMI based on a given height (in centimeters) and weight (in kilograms) and
> then returns a message that suits the results.

### 9.2 Exercise calculator

> Create the code of this exercise in file *exerciseCalculator.ts*. Write a function
> *calculateExercises* that calculates the average time of *daily exercise hours*, compares it to
> the *target amount* of daily hours and returns an object that includes the following values:
> the number of days, the number of training days, the original target value, the calculated
> average time, a boolean value describing if the target was reached, a rating between the
> numbers 1-3 that tells how well the hours are met, and a text value explaining the rating.

### 9.3 Command line

> Change the previous exercises so that you can give the parameters of *bmiCalculator* and
> *exerciseCalculator* as command-line arguments.

### 9.4 Express

> Add Express to your dependencies and create an HTTP GET endpoint *hello* that answers
> 'Hello Full Stack!'. The web app should be started with the commands *npm start* in production
> mode and *npm run dev* in development mode.

### 9.5 WebBMI

> Add an endpoint for the BMI calculator that can be used by doing an HTTP GET request to the
> endpoint *bmi* and specifying the input with query string parameters. For example, to get the BMI
> of a person with a height of 180 and a weight of 72, the URL is
> `http://localhost:3003/bmi?height=180&weight=72`. The response is a JSON of the form: …

### 9.6 Eslint

> Configure your project to use the above ESLint settings and fix all the warnings.

### 9.7 WebExercises

> Add an endpoint to your app for the exercise calculator. It should be used by doing an HTTP POST
> request to the endpoint `http://localhost:3003/exercises` with the following input in the request
> body: …

### 9.8 : Patientor backend, step1

> Initialize a new backend project that will work with the frontend. Configure ESLint and tsconfig
> with the same configurations as proposed in the material. Define an endpoint that answers HTTP GET
> requests for route */api/ping*. The project should be runnable with npm scripts, both in
> development mode and, as compiled code, in production mode.

### 9.9 : Patientor backend, step2

> Fork and clone the project patientor. Start the project with the help of the README file. You
> should be able to use the frontend without a functioning backend.

### 9.10 : Patientor backend, step3

> Create a type *Diagnosis* and use it to create endpoint */api/diagnoses* for fetching all
> diagnoses with HTTP GET. Structure your code properly by using meaningfully-named directories and
> files.

### 9.11 : Patientor backend, step4

> Create data type *Patient* and set up the GET endpoint */api/patients* which returns all the
> patients to the frontend, excluding field *ssn*. Use a utility type to make sure you are selecting
> and returning only the wanted fields.

### 9.12 : Patientor backend, step5

> Create a POST endpoint */api/patients* for adding patients. Ensure that you can add patients also
> from the frontend. You can create unique ids of type *string* using the uuid library.

### 9.13 : Patientor backend, step6

> Set up safe parsing, validation and type predicate to the POST */api/patients* request. Refactor
> the *gender* field to use an enum type.

### 9.14 : Patientor backend, step7

> Use Zod to validate the requests to the POST endpoint */api/patients*.

### 9.15

> Create a new Vite app with TypeScript. This exercise is similar to the one you have already done
> in Part 1 of the course, but with TypeScript and some extra tweaks.

### 9.16

> Let us now continue extending the app created in exercise 9.15. First, add the type information
> and replace the variable *courseParts* with the one from the example below.

### 9.17

> Create a TypeScript React app with similar configurations as the apps of this section. Fetch the
> diaries from the backend and render those to screen. Do all the required typing and ensure that
> there are no ESLint errors.

### 9.18

> Make it possible to add new diary entries from the frontend. In this exercise you may skip all
> validations and assume that the user just enters the data in a correct form.

### 9.19

> Notify the user if the creation of a diary entry fails in the backend, show also the reason for
> the failure.

### 9.20

> Addition of a diary entry is now very error prone since user can type anything to the input
> fields. The situation must be improved. Modify the input form so that the date is set with a
> HTML date input element, and the weather and visibility are set with HTML radio buttons. … Your
> app should all the time stay well typed and there should not be any ESLint errors and no ESLint
> rules should be ignored.

### 9.21 : Patientor, step1

> Create an endpoint */api/patients/:id* to the backend that returns all of the patient information
> for one patient, including the array of patient entries that is still empty for all the patients.
> For the time being, expand the backend types as follows: …

### 9.22 : Patientor, step2

> Create a page for showing a patient's full information in the frontend. The user should be able to
> access a patient's information by clicking the patient's name.

### 9.23 : Patientor, step 3

> Define the types *OccupationalHealthcareEntry* and *HospitalEntry* so that those conform with the
> new example data. Ensure that your backend returns the entries properly when you go to an
> individual patient's route.

### 9.24 : Patientor, step 4

> Extend a patient's page in the frontend to list the *date*, *description* and *diagnoseCodes* of
> the patient's entries. You can use the same type definition for an *Entry* in the frontend.

### 9.25 : Patientor, step 5

> Fetch and add diagnoses to the application state from the */api/diagnoses* endpoint. Use the new
> diagnosis data to show the descriptions for patient's diagnosis codes.

### 9.26 : Patientor, step 6

> Extend the entry listing on the patient's page to include the Entry's details, with a new
> component that shows the rest of the information of the patient's entries, distinguishing
> different types from each other. … You should use a *switch case*-based rendering and
> *exhaustive type checking* so that no cases can be forgotten.

### 9.27 : Patientor, step 7

> We have established that patients can have different kinds of entries. … Your next task is to add
> endpoint */api/patients/:id/entries* to your backend, through which you can POST an entry for a
> patient. Remember that we have different kinds of entries in our app, so our backend should
> support all those types and check that at least all required fields are given for each type.

### 9.28 : Patientor, step 8

> Now that our backend supports adding entries, we want to add the corresponding functionality to
> the frontend. In this exercise, you should add a form for adding an entry to a patient. An
> intuitive place for accessing the form would be on a patient's page.

### 9.29 : Patientor, step 9

> Extend your solution so that it supports *all the entry types*. Improve the entry creation forms so
> that it makes it hard to enter incorrect dates, diagnosis codes and health rating.

### 9.30 : Patientor, step 10

> Improve the entry creation forms so that it makes it hard to enter incorrect dates, diagnosis
> codes and health rating. Your improved form might look something like this: …

---

## Repository layout

```
fullstack-open-part9/
├── verify.mjs                  # LOCAL verifier (lint + build + official suites + smoke checks)
├── healthapp/                  # exercises 9.1-9.7   (Node + TypeScript + Express)
├── patientor/
│   ├── backend/                 # exercises 9.8-9.14, 9.21, 9.23, 9.27 (Express + TypeScript + CORS)
│   └── frontend/                # exercises 9.22, 9.24-9.26, 9.28-9.30 (Vite + React + TS)
├── courseinfo/                  # exercises 9.15-9.16 (Vite + React + TS, Header/Content/Total)
├── flightdiaries/
│   ├── backend/                 # flight diary API used by exercises 9.17-9.20 (Express + TypeScript + zod)
│   └── frontend/                # exercises 9.17-9.20 (Vite + React + TypeScript)
└── tests/                       # the OFFICIAL autograding suites, copied verbatim
    ├── healthapp-tests/         #   11 tests, baseURL http://localhost:3000
    ├── patientor-api-tests/     #    8 tests, baseURL http://localhost:3001
    └── patientor-tests/         #    6 tests (Playwright e2e), baseURL http://localhost:5173
```

### Module ports

| Module | Port | Notes |
|---|---|---|
| healthapp | 3000 (official) | the verifier falls back to 3010 when 3000 is taken by another service on the machine |
| patientor/backend | 3001 | `/api/ping`, `/api/diagnoses`, `/api/patients`, `/api/patients/:id`, `/api/patients/:id/entries` |
| patientor/frontend | 5173 | `npm run preview` serves the production build |
| flightdiaries/backend | 3002 | `/ping`, `/api/diaries` (zod-validated) |
| flightdiaries/frontend | 5174 | `npm run dev` / `npm run preview` |

---

## How to run

```bash
# one module
cd healthapp
npm install --legacy-peer-deps
npm run lint
npm run build
npm start            # http://localhost:3000

# the whole repository, locally
node verify.mjs
```

`verify.mjs` lints and compiles every module, starts the four servers, runs the three
official suites and the flight diaries smoke checks, then stops the servers.
It exits **0** only if everything passed.

## The verifier is LOCAL

> **The verification of this repository is LOCAL.** `verify.mjs` runs the official
> autograding suites on this machine, with the servers started by the verifier itself.
> It does **not** depend on GitHub Actions, on any CI provider, or on a green badge in
> the repository page. A green CI badge is not proof that the code works; the proof
> here is the local run of the official suites, whose output is recorded in the
> project ledger.
>
> The workflows of this repository do run. On 2026-12-11 the Patientor API workflow
> finished green (run `48900880567`) and the two Playwright workflows failed on
> `ubuntu-latest`, whose image no longer installs Chromium where Playwright expects
> it. The same three workflows, pinned to `ubuntu-24.04`, were green on
> `Randolfjoan/fs-typescript` at `058e400` (2026-12-12 13:49Z). This repository now
> uses that runner. The local verifier remains the execution of the official suites.

## Who did what

| | |
|---|---|
| **Randolf (Joan)** | supervision and approval: scope, exercise order, publication of the repository, delivery on the course platform |
| **ATLAS** | implementation and verification: all the code, the local verifier, the transcription of the official statements, the comparison against the official autograding |

## Comparison with the official autograding

The official course autograding lives in the repository
`fullstack-hy2020/fs-typescript` and runs as three GitHub Actions workflows on push to
the `xmain`/`xmaster` branches:

| Official workflow | Official suite | Local equivalent | Result |
|---|---|---|---|
| `healthapp-e2e-tests.yml` | `healthapp-tests` (11 tests) | same suite, run locally | **11 passed** |
| `patientor-api-tests.yml` | `patientor-api-tests` (8 tests) | same suite, run locally | **8 passed** |
| `patientor-e2e-tests.yml` | `patientor-tests` (6 tests) | same suite, run locally | **6 passed** |
| — | no official suite for the flight diaries | local smoke checks (ping, list, zod 400, create 201) | **4 passed** |

**They are equivalent in what they assert**: the local verifier executes the very same
test files that the official workflows execute, against the same modules and the same
ports. Two differences are declared explicitly:

1. **Where it runs.** The workflows in this repository run on `ubuntu-24.04` in GitHub
   Actions on push to `xmain`/`xmaster`; the local verifier runs on this machine
   (Windows 11, Node 24) with the servers it starts itself.
2. **One port.** `tests/healthapp-tests/playwright.config.ts` uses
   `baseURL: process.env.HEALTHAPP_BASE_URL ?? 'http://localhost:3000'`. The default is
   the official port. On the machine where this was verified, port 3000 was already
   owned by another service (`ARCHAEON Bank`), so the verifier detected it, ran the
   suite against `:3010` and **printed the deviation** instead of hiding it.

The official suites are used unmodified; the only edited file is the
`playwright.config.ts` quoted above, and the only change is the `baseURL` expression.

## Attribution of official material

* The seed data (`patientor/backend/src/data/patients.ts`, `diagnoses.ts`) comes from
  the course's own repository `fullstack-hy2020/misc` (`patients-full.ts`,
  `diagnoses.ts`), with the `gender` values expressed with the `Gender` enum.
* The three autograding suites under `tests/` are copied from
  `fullstack-hy2020/fs-typescript` (branches `xmain`/`xmaster`), with the single
  `baseURL` change described above.
* The exercise statements in this README are transcribed from
  `fullstack-hy2020/fullstack-hy2020.github.io`, branch `source`.
