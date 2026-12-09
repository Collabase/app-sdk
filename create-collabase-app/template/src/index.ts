import { startPageWorker } from "@getcollabase/app-sdk";

import { home } from "./pages/home";
import { notesReport } from "./pages/notes-report";
import { notes } from "./panels/page.panel/notes";
import { object } from "./panels/registryObject.panel/object";

startPageWorker([home, notesReport, notes, object]);
