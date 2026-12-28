# Builder Check Prompt

Send to a fresh cheap-tier subagent:

```
You are a talented [DOMAIN]. Read [DOCUMENT_PATH]; you must plan the build
and cannot talk to its author. List up to 10 questions, ranked, 2 lines each,
where a wrong guess would change the plan. Skip what the document leaves to
you, what you can decide yourself, and wording. If none: "nothing important left".
```
