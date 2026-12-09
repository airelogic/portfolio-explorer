/** Radius the project lead arc is centred on. */
export const LEAD_ARC_RADIUS = 60;

/** Stroke width of the project lead arc. */
export const LEAD_ARC_WIDTH = 17;

/** Team bars start at the outer edge of the lead arc so no part of them is hidden underneath it. */
export const TEAM_BAR_INNER_RADIUS = LEAD_ARC_RADIUS + LEAD_ARC_WIDTH / 2;

/** Outer radius reached by the bar of the project with the largest team. */
export const TEAM_BAR_MAX_OUTER_RADIUS = 230;

/** Smallest width drawn for a team with at least one person, so small teams never vanish. */
export const TEAM_BAR_MIN_WIDTH = 2;

/**
 * Width of a project's team bar.
 *
 * Every project gets the same angle, so a bar is an annular sector whose area
 * is proportional to (outer² − inner²). The outer radius is chosen so that the
 * bar's area, rather than its width, is proportional to the team's headcount;
 * sizing by width alone makes large teams look disproportionately big.
 */
export function teamBarWidth(headcount: number, maxHeadcount: number): number {
  // Missing, invalid or non-positive values draw no bar
  if (
    !Number.isFinite(headcount) ||
    !Number.isFinite(maxHeadcount) ||
    headcount <= 0 ||
    maxHeadcount <= 0
  ) {
    return 0;
  }

  const inner = TEAM_BAR_INNER_RADIUS;
  const fraction = Math.min(headcount / maxHeadcount, 1);
  const outer = Math.sqrt(
    inner * inner + fraction * (TEAM_BAR_MAX_OUTER_RADIUS ** 2 - inner * inner)
  );

  return Math.max(outer - inner, TEAM_BAR_MIN_WIDTH);
}
