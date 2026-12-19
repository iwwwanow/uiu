// waybar (GTK CSS): все роли как @define-color uiu_<role>. style.css в dotfiles
// импортирует файл и ссылается только на @uiu_* — никаких hex в style.css.

import type { Theme } from "../theme";
import { gtkColors } from "./gtk";

export function waybar(t: Theme): string {
  return gtkColors(t, "uiu — waybar colors (light)");
}
