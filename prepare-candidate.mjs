import { validateCandidate } from './desktop-release.mjs';
import { readFileSync, appendFileSync } from 'node:fs';
const candidate = JSON.parse(readFileSync('candidate.json', 'utf8'));
validateCandidate(candidate);
appendFileSync(process.env.GITHUB_OUTPUT, `revision=${candidate.revision}\n`);
appendFileSync(
  process.env.GITHUB_STEP_SUMMARY,
  candidate.scope === 'admin'
    ? `## Admin ready for production review\n\nAdmin commit: \`${candidate.revision}\`\n\nCustomer API/web baseline: \`${candidate.baselineRevision}\`\n\n[Release preparation run](${candidate.stagingRun})\n\nOnly the admin service changes. Customer services must still match the baseline after the existing production Environment approval.\n`
    : `## Ready for production review\n\nApplication commit: \`${candidate.revision}\`\n\nProduction desktop version: **${candidate.desktopVersion}**\n\n[Desktop preparation run](${candidate.stagingRun})\n\nReview migrations and backup readiness before approving the production environment. Production deploys \`@app/api\` and \`@app/web\` (keeping \`@app/admin\` paused unless separately promoted) and publishes the verified production desktop installers.\n`,
);
