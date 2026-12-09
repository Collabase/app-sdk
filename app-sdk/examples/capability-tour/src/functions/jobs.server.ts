import { checkpoint, defineServerFunction, done, unwrap } from "@getcollabase/app-sdk/server";
import type { JobContinue, JobDone, JobSegmentArgs } from "@getcollabase/app-sdk/server";

import { IDEAS, STATUS } from "./ideas-store";

type JobAnswer = JobContinue | JobDone;

function pageNumber(state: unknown): number {
    return typeof state === "object" && state !== null && "page" in state && typeof state.page === "number"
        ? state.page
        : 0;
}

/**
 * A scheduled job (see `jobs/nightly-recount.json`) in segments: each segment does a bounded amount of work and ends
 * with `checkpoint`, so a restart continues from the saved state instead of starting over.
 */
export const recount = defineServerFunction<JobSegmentArgs, JobAnswer>(async (args, ctx) => {
    const page = pageNumber(args.job.checkpoint);
    const list = unwrap(await ctx.platform.collections.list(IDEAS, { limit: 100, orderBy: "votes:desc" }));
    const progress = Math.min(90, 30 + page * 30);
    if (list.nextCursor !== null && page < 2)
        return checkpoint({ page: page + 1 }, progress, { label: `Page ${page + 1}` });
    await ctx.platform.kv.set("lastRecount", new Date().toISOString());
    return done({ counted: list.items.length });
});

/** A job a person or a function starts on demand with `ctx.platform.jobs.start`. */
export const archiveDone = defineServerFunction<JobSegmentArgs, JobAnswer>(async (_args, ctx) => {
    const list = unwrap(
        await ctx.platform.collections.list(IDEAS, { filter: JSON.stringify({ status: STATUS.DONE }), limit: 100 }),
    );
    await Promise.all(list.items.map((item) => ctx.platform.collections.delete(IDEAS, item.id)));
    return done({ removed: list.items.length });
});

/** Starts the archive job. The idempotency key makes a double click start one job, not two. */
export const startArchive = defineServerFunction<{ requestId: string }, { jobId: string }>(async (args, ctx) => {
    const job = unwrap(await ctx.platform.jobs.start("archive-done", undefined, { idempotencyKey: args.requestId }));
    return { jobId: job.id };
});
