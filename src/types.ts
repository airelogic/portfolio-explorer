export interface PortfolioTheme {
  item: string;
  itemLead: string;
  area: string;
  logo: string;
}

export interface Portfolio {
  portfolio?: string;
  portFolioManagementTeam?: PortFolioManagementTeamUI;
  portfolioGroups: PortfolioGroup[];
}

interface PortfolioItemBase {
  title: string;
  description: string;
}

export interface PortFolioManagementTeamUI extends PortfolioItemBase {
  id: string;
  team: Person[];
}

export interface PortfolioGroup extends PortfolioItemBase {
  groupResponsiblePerson?: Person[];
  areas: PortfolioArea[];
}

export interface Person {
  name?: string;
  email?: string;
}

export interface PortfolioArea extends PortfolioItemBase {
  id: string;
  alias?: string | null;
  startDate: Date | null;
  endDate: Date | null;
  customer?: string;
  dept?: string;
  responsiblePerson?: Person[];
  team: Person[];
  /**
   * Number of distinct people actively working on the project, including the
   * responsible person. The area of the project's team bar is proportional to it.
   */
  scale: number;
}