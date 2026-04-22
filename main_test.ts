import { assertEquals, assertStringIncludes } from "@std/assert";
import { createSvgWithShadow } from "./main.ts";

Deno.test(function svgEffectTest() {
  const svg = createSvgWithShadow("Test", "red");
  assertStringIncludes(svg, 'fill="red"');
  assertStringIncludes(svg, "filter=\"url(#shadow)\"");
  assertStringIncludes(svg, "Test");
});
