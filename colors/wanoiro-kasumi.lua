-- Generated from wanoiro (scripts/build-extras.ts). Do not edit by hand.
vim.cmd("highlight clear")
vim.o.background = "light"
vim.g.colors_name = "wanoiro-kasumi"

local c = {
  ["background"] = "#fbfaf5",
  ["surface"] = "#fef4f4",
  ["selection"] = "#bce2e8",
  ["border"] = "#bbbcde",
  ["foreground"] = "#595857",
  ["muted"] = "#949495",
  ["comment"] = "#949495",
  ["accent"] = "#165e83",
  ["secondary"] = "#f09199",
  ["onAccent"] = "#fbfaf5",
  ["error"] = "#b7282e",
  ["warning"] = "#c39143",
  ["success"] = "#928c36",
  ["info"] = "#165e83",
  ["keyword"] = "#824880",
  ["string"] = "#928c36",
  ["function"] = "#165e83",
  ["number"] = "#96514d",
  ["type"] = "#223a70",
}

local tint = {
  ["success"] = "#e1dfc5",
  ["warning"] = "#ede0c9",
  ["error"] = "#eac6c3",
}

local hl = function(group, opts)
  vim.api.nvim_set_hl(0, group, opts)
end

hl("Normal", { fg = c["foreground"], bg = c["background"] })
hl("NormalFloat", { fg = c["foreground"], bg = c["surface"] })
hl("FloatBorder", { fg = c["border"], bg = c["surface"] })
hl("FloatTitle", { fg = c["accent"], bg = c["surface"], bold = true })
hl("Cursor", { fg = c["background"], bg = c["foreground"] })
hl("lCursor", { fg = c["background"], bg = c["foreground"] })
hl("CursorLine", { bg = c["surface"] })
hl("CursorColumn", { bg = c["surface"] })
hl("ColorColumn", { bg = c["surface"] })
hl("CursorLineNr", { fg = c["accent"], bold = true })
hl("LineNr", { fg = c["muted"] })
hl("SignColumn", { bg = c["background"] })
hl("FoldColumn", { fg = c["muted"], bg = c["background"] })
hl("Folded", { fg = c["muted"], bg = c["surface"] })
hl("Visual", { bg = c["selection"] })
hl("Search", { fg = c["background"], bg = c["secondary"] })
hl("IncSearch", { fg = c["onAccent"], bg = c["accent"] })
hl("CurSearch", { fg = c["onAccent"], bg = c["accent"] })
hl("Substitute", { fg = c["onAccent"], bg = c["accent"] })
hl("MatchParen", { bg = c["selection"], bold = true })
hl("Pmenu", { fg = c["foreground"], bg = c["surface"] })
hl("PmenuSel", { bg = c["selection"], bold = true })
hl("PmenuSbar", { bg = c["surface"] })
hl("PmenuThumb", { bg = c["border"] })
hl("StatusLine", { fg = c["foreground"], bg = c["surface"] })
hl("StatusLineNC", { fg = c["muted"], bg = c["surface"] })
hl("TabLine", { fg = c["muted"], bg = c["surface"] })
hl("TabLineSel", { fg = c["foreground"], bg = c["background"], bold = true })
hl("TabLineFill", { bg = c["surface"] })
hl("WinSeparator", { fg = c["border"] })
hl("WinBar", { fg = c["foreground"], bg = c["background"], bold = true })
hl("WinBarNC", { fg = c["muted"], bg = c["background"] })
hl("QuickFixLine", { bg = c["selection"], bold = true })
hl("Conceal", { fg = c["muted"] })
hl("NonText", { fg = c["border"] })
hl("Whitespace", { fg = c["border"] })
hl("EndOfBuffer", { fg = c["background"] })
hl("Directory", { fg = c["function"] })
hl("Title", { fg = c["accent"], bold = true })
hl("Question", { fg = c["info"] })
hl("MoreMsg", { fg = c["info"] })
hl("ModeMsg", { fg = c["foreground"], bold = true })
hl("ErrorMsg", { fg = c["error"] })
hl("WarningMsg", { fg = c["warning"] })
hl("OkMsg", { fg = c["success"] })
hl("SpellBad", { sp = c["error"], undercurl = true })
hl("SpellCap", { sp = c["warning"], undercurl = true })
hl("SpellLocal", { sp = c["info"], undercurl = true })
hl("SpellRare", { sp = c["secondary"], undercurl = true })
hl("Comment", { fg = c["comment"], italic = true })
hl("Constant", { fg = c["number"] })
hl("String", { fg = c["string"] })
hl("Character", { fg = c["string"] })
hl("Number", { fg = c["number"] })
hl("Boolean", { fg = c["number"] })
hl("Float", { fg = c["number"] })
hl("Identifier", { fg = c["foreground"] })
hl("Function", { fg = c["function"] })
hl("Statement", { fg = c["keyword"] })
hl("Keyword", { fg = c["keyword"] })
hl("Conditional", { fg = c["keyword"] })
hl("Repeat", { fg = c["keyword"] })
hl("Label", { fg = c["keyword"] })
hl("Exception", { fg = c["keyword"] })
hl("Operator", { fg = c["foreground"] })
hl("PreProc", { fg = c["keyword"] })
hl("Type", { fg = c["type"] })
hl("Special", { fg = c["secondary"] })
hl("Delimiter", { fg = c["muted"] })
hl("Underlined", { underline = true })
hl("Error", { fg = c["error"] })
hl("Todo", { fg = c["onAccent"], bg = c["accent"], bold = true })
hl("@variable", { fg = c["foreground"] })
hl("@property", { fg = c["foreground"] })
hl("@punctuation", { fg = c["muted"] })
hl("DiagnosticError", { fg = c["error"] })
hl("DiagnosticWarn", { fg = c["warning"] })
hl("DiagnosticInfo", { fg = c["info"] })
hl("DiagnosticHint", { fg = c["muted"] })
hl("DiagnosticOk", { fg = c["success"] })
hl("DiagnosticUnderlineError", { sp = c["error"], undercurl = true })
hl("DiagnosticUnderlineWarn", { sp = c["warning"], undercurl = true })
hl("DiagnosticUnderlineInfo", { sp = c["info"], undercurl = true })
hl("DiagnosticUnderlineHint", { sp = c["muted"], undercurl = true })
hl("DiagnosticUnderlineOk", { sp = c["success"], undercurl = true })
hl("DiagnosticDeprecated", { sp = c["muted"], strikethrough = true })
hl("Added", { fg = c["success"] })
hl("Changed", { fg = c["warning"] })
hl("Removed", { fg = c["error"] })
hl("DiffAdd", { bg = tint["success"] })
hl("DiffChange", { bg = tint["warning"] })
hl("DiffDelete", { fg = c["error"], bg = tint["error"] })
hl("DiffText", { bg = c["selection"] })
