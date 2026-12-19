import { describe, it, expect } from "vitest"
import { aliasRowToVariables, findColumn } from "./match-columns"

describe("match-columns", () => {
  it("matches headers ignoring case, accents and spaces", () => {
    expect(findColumn("codigo", ["Producto ", "Código"])).toBe("Código")
    expect(findColumn("producto", ["Producto "])).toBe("Producto ")
    expect(findColumn("talle", ["color"])).toBeUndefined()
  })
  it("aliases loosely matching columns to the exact variable name", () => {
    const row = { "Producto ": "Remera", Código: "1001" }
    expect(aliasRowToVariables(row, ["producto", "codigo"])).toMatchObject({ producto: "Remera", codigo: "1001" })
  })
  it("keeps exact matches untouched", () => {
    const row = { producto: "A" }
    expect(aliasRowToVariables(row, ["producto"])).toBe(row)
  })
})
