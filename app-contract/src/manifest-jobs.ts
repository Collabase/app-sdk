import { z } from "zod";

import { duplicates } from "./issues";
import type { ManifestIssue } from "./issues";
import { functionNameSchema } from "./ids";
import { checkCronSchedule } from "./manifest-cron";
import type { AppManifestV1 } from "./manifest";

export const MAX_JOBS = 20;
export const MAX_JOB_CONCURRENCY = 5;
export const JOB_KEY_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/;

export const jobDeclarationSchema = z.strictObject({
    key: z.string().regex(JOB_KEY_PATTERN),
    fn: functionNameSchema,
    schedule: z.string().min(1).max(100).optional(),
    concurrency: z.number().int().min(1).max(MAX_JOB_CONCURRENCY).optional(),
});

export const jobManifestFields = {
    jobs: z.array(jobDeclarationSchema).max(MAX_JOBS).default([]),
};

export type JobDeclaration = z.infer<typeof jobDeclarationSchema>;

/** The checks of the job field that span several fields; field shapes are the job of `jobManifestFields`. */
export function jobManifestIssues(manifest: AppManifestV1): ManifestIssue[] {
    const declared = new Set(manifest.functions);
    const issues: ManifestIssue[] = duplicates(manifest.jobs.map((job) => job.key)).map((index) => ({
        path: `jobs.${index}.key`,
        message: "Duplicate job key",
    }));
    manifest.jobs.forEach((job, index) => {
        if (!declared.has(job.fn))
            issues.push({ path: `jobs.${index}.fn`, message: `Function ${job.fn} is not declared in functions` });
        if (job.schedule === undefined) return;
        const check = checkCronSchedule(job.schedule);
        if (!check.ok) issues.push({ path: `jobs.${index}.schedule`, message: check.message });
    });
    return issues;
}
