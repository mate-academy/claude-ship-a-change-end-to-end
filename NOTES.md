# Notes

## Plan
I used OPUSPLAN to come up with the plan and gave it the general instructions. When Claude came back with suggestions, the plan was good. I then asked it to first create a proper branch name for the feature.

## Model choice
I chose Opus to plan and then Sonnet to execute.

## Commit split
I asked for one commit per file, for order's sake. After everything was done, I asked it to run the tests.

## Review
Review found no bugs. The main gap is that PUT validates more strictly than POST, and the email check only requires an '@'.
