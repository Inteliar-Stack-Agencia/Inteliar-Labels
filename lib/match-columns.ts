// Excel headers often differ from the template variable only by case, accents
// or stray spaces ("Producto", "producto ", "código" vs "codigo"). Match them
// loosely so the data still reaches the label instead of printing {{variable}}.

export function normalizeKey(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[\s_-]+/g, "")
    .toLowerCase()
}

// Finds the Excel column that corresponds to a template variable ("" if none).
export function findColumn(variable: string, columns: string[]): string | undefined {
  if (columns.includes(variable)) return variable
  const target = normalizeKey(variable)
  return columns.find((c) => normalizeKey(c) === target)
}

// Returns the row plus an alias for every template variable whose exact name
// is missing but whose column matches loosely.
export function aliasRowToVariables(
  row: Record<string, string>,
  variables: string[]
): Record<string, string> {
  const columns = Object.keys(row)
  let out = row
  for (const v of variables) {
    if (v in row) continue
    const col = findColumn(v, columns)
    if (col !== undefined) {
      if (out === row) out = { ...row }
      out[v] = row[col]
    }
  }
  return out
}
