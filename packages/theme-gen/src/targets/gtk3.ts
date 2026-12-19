// GTK3: один файл цветов на экран входа (gtkgreet) и блокировку (gtklock).
// style.css каждого импортирует файл и ссылается только на @uiu_*.

import type { Theme } from "../theme";
import { gtkColors } from "./gtk";

export function gtk3(t: Theme): string {
  return gtkColors(t, "uiu — gtk3 colors (light) — gtklock + gtkgreet");
}
