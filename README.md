# running-late-reason-line

A one-line excuse for running late that skips traffic and alarm clocks entirely: the houseplants staged an intervention, and all seven had to be heard out. Running the program validates the line (single sentence, plain ASCII, under 180 characters, no cliches), writes it to `entry.txt` inside `MAKEFUN_OUTPUT_DIR`, reads it back to verify it is byte-identical, and prints it to stdout.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---
