import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "面包配方";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "bread_recipe",
    description: "面包配方：按参数返回烘焙实操方案。",
    parameters: {"flour":{"type":"number","description":"面粉克数，默认300"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const flour = Number(a.flour) || 300;
  const water = Math.round(flour * 0.65);
  const yeast = Math.round(flour * 0.01 * 10) / 10;
  const salt = Math.round(flour * 0.02 * 10) / 10;
  const sugar = Math.round(flour * 0.05);
  const oil = Math.round(flour * 0.04);
  return { output: { flourG: flour, waterG: water, yeastG: yeast, saltG: salt, sugarG: sugar, oilG: oil, note: "基础白吐司：面粉:水 = 1:0.65（65%含水量）、酵母1%、盐2%、糖5%、油4%；揉出薄膜后一发1小时、整形二发45分钟、180℃烤35分钟。" } };
})(args),
  }));
}

export { apply, inject, name };
