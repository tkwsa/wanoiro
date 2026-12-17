import type { Format } from "./usage-format";

/** Formats whose files are read from the repository */
export const TOOL_FORMATS: readonly Format[] = [
  {
    id: "usage-neovim",
    title: "Neovim",
    install: [
      "The repository is a Neovim plugin. Install it with your plugin manager, such as lazy.nvim.",
    ],
    samples: [
      `{
  "tkwsa/wanoiro",
  lazy = false,
  priority = 1000,
  config = function()
    vim.cmd.colorscheme("wanoiro-sumi")
  end,
}`,
    ],
  },
  {
    id: "usage-starship",
    title: "Starship",
    install: [
      "Append the palettes in ",
      { code: "extras/starship/wanoiro.toml" },
      " to your ",
      { code: "starship.toml" },
      " once, then pick one with ",
      { code: "palette" },
      " before any table.",
    ],
    samples: [
      `palette = "wanoiro-sumi"

[character]
success_symbol = "[>](bold accent)"
error_symbol = "[>](bold error)"`,
    ],
  },
  {
    id: "usage-wezterm",
    title: "WezTerm",
    install: [
      "Put the color schemes in ",
      { code: "extras/wezterm/" },
      " into ",
      { code: "~/.config/wezterm/colors" },
      ", then pick one in ",
      { code: "wezterm.lua" },
      ".",
    ],
    samples: [`config.color_scheme = "wanoiro-sumi"`],
  },
  {
    id: "usage-tmux",
    title: "tmux",
    install: [
      "Put the configs in ",
      { code: "extras/tmux/" },
      " into ",
      { code: "~/.config/tmux" },
      " and load one from ",
      { code: "tmux.conf" },
      ". Your formats can use the colors through ",
      { code: "#{@wanoiro-<token>}" },
      ".",
    ],
    samples: [
      `source-file ~/.config/tmux/wanoiro-sumi.conf
set -g status-left "#[fg=#{@wanoiro-on-accent},bg=#{@wanoiro-accent},bold] #S #[default] "`,
    ],
  },
];
