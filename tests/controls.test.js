import test from "node:test";
import assert from "node:assert/strict";
import { Controls } from "../js/controls.js";

test("keyboard controls dispatch documented gameplay actions",()=>{
  const listeners=new Map();
  globalThis.window={addEventListener:(name,handler)=>listeners.set(name,handler),removeEventListener:(name)=>listeners.delete(name)};
  const actions=[];
  const controls=new Controls(action=>actions.push(action));
  listeners.get("keydown")({code:"KeyA",preventDefault(){}});
  listeners.get("keydown")({code:"KeyD",preventDefault(){}});
  listeners.get("keydown")({code:"KeyW",preventDefault(){}});
  listeners.get("keydown")({code:"KeyS",preventDefault(){}});
  listeners.get("keydown")({code:"Space",preventDefault(){}});
  listeners.get("keydown")({code:"KeyE",preventDefault(){}});
  listeners.get("keydown")({code:"KeyQ",preventDefault(){}});
  listeners.get("keydown")({code:"KeyR",preventDefault(){}});
  assert.deepEqual(actions,["left","right","up","down","activate","source","mode","restart"]);
  controls.destroy();
  delete globalThis.window;
});
