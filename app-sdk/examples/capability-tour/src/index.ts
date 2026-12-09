import { startPageWorker } from "@getcollabase/app-sdk";

import { ideaStats } from "./gadgets/idea-stats";
import { home } from "./pages/home";
import { ideas } from "./pages/ideas";
import { ideasReport } from "./pages/ideas-report";
import { taskIdeas } from "./pages/task-ideas";
import { pageIdeas } from "./panels/page.panel/page-ideas";
import { projectIdeas } from "./panels/project.panel/project-ideas";

// Pages, panels, gadgets and report views are all served by the same worker; the host asks for one by its key.
startPageWorker([home, ideas, ideasReport, taskIdeas, pageIdeas, projectIdeas, ideaStats]);
