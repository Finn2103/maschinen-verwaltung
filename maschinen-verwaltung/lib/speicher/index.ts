// Die eine Stelle, die die Umsetzung auswaehlt (ADR 0011).
// Mit #120 wird hier auf die PostgreSQL-Umsetzung umgestellt. Nur diese Zeile.

import type { MaschinenSpeicher } from "../maschine";
import type { RechteSpeicher } from "../rechte";
import type { ReservierungSpeicher } from "../reservierung";
import { arbeitsspeicher } from "./arbeitsspeicher";

export const speicher: ReservierungSpeicher & MaschinenSpeicher & RechteSpeicher = arbeitsspeicher;
