import { SimplePool } from "nostr-tools";
import "websocket-polyfill";
import { readFileSync } from "fs";

const relays = readFileSync("./config/relays.txt", "utf-8")
  .split(/\n|\r\n|\r/)
  .filter((x) => !x.match(/^#/))
  .filter((x) => !(x === ""));
const pool = new SimplePool();

const event =
{}
; // prettier-ignore

Promise.allSettled(pool.publish(relays, event));
