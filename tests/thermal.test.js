import test from "node:test";
import assert from "node:assert/strict";
import { ThermalStrip } from "../js/thermal.js";

test("thermal bending follows the linear model",()=>{
  const strip=new ThermalStrip({temperature:55,neutral:20,k:.45,target:55});
  assert.equal(strip.angle,15.75);
  assert.equal(strip.inTolerance,true);
});
