import React, { Component } from "react";
import ProjectArcSVG from "./ProjectArcSVG";
import "./PortfolioExplorer.css";
import AreaArcSVG from "./AreaArcSVG";
import PortfolioOversight from "./PortfolioOversight";
import {
  LEAD_ARC_RADIUS,
  TEAM_BAR_INNER_RADIUS,
  teamBarWidth,
} from "./teamBarSizing";
import {
  Portfolio,
  PortfolioArea,
  PortfolioTheme,
  PortfolioGroup,
} from "./types";

interface PortfolioExplorerProps {
  title: string;
  portfolio: Portfolio;
  portfolioTheme: PortfolioTheme;
  areaonclick: (area: PortfolioArea) => void;
  portfoliooversightonclick: (areaId: string) => void;
  groupOnClick: (group: PortfolioGroup) => void;
  showTeamMembers?: boolean;
}

interface PortfolioExplorerState {
  show: boolean;
  currentPortfolioItem: PortfolioArea | null;
}

export class PortfolioExplorer extends Component<
  PortfolioExplorerProps,
  PortfolioExplorerState
> {
  render() {
    const r1 = LEAD_ARC_RADIUS;

    const title = this.props.title;
    const { portfolioGroups: areas, portFolioManagementTeam: oversight } = this.props.portfolio;

    const projects = areas.reduce(
      (arr, group) => [...group.areas, ...arr],
      [] as PortfolioArea[]
    );

    // Bars are sized relative to the project with the largest team.
    // Skip missing or invalid scales so one bad project can't hide every bar.
    const maxHeadcount = projects.reduce(
      (max, area) =>
        Number.isFinite(area.scale) ? Math.max(max, area.scale) : max,
      0
    );

    const spacing = projects.length > 1 ? 2 * projects.length : 0;
    const fullAreaDeg = 360 / projects.length;
    const projDeg = (360 - spacing) / projects.length;

    const projectsSVG = projects.map((portfolioItem, index) => {
      // The bar's stroke is centred on r2, so it spans TEAM_BAR_INNER_RADIUS to TEAM_BAR_INNER_RADIUS + strokeWidth
      let strokeWidth = teamBarWidth(portfolioItem.scale, maxHeadcount);
      let r2 = TEAM_BAR_INNER_RADIUS + strokeWidth / 2;
      let pRot = index * fullAreaDeg * -1;
      return (
        <ProjectArcSVG
          portfolioTheme={this.props.portfolioTheme}
          areaonclick={this.props.areaonclick}
          portfolioItem={portfolioItem}
          key={index}
          r1={r1}
          r2={r2}
          deg={projDeg}
          rot={pRot}
          strokeWidth={strokeWidth}
          theme={this.props.portfolioTheme}
          showTeamMembers={this.props.showTeamMembers}
        />
      );
    });

    var rotInitial = -fullAreaDeg;
    const areasSVG: Array<JSX.Element> = [];
    areas.forEach((portfolioGroup, index) => {
      var projectCount = portfolioGroup.areas.length;
      var spacing = areas.length > 1 ? 3 : 0;
      var deg = fullAreaDeg * projectCount - spacing;
      areasSVG.push(
        <AreaArcSVG
          portfolioTheme={this.props.portfolioTheme}
          portfoliogrouponclick={this.props.groupOnClick}
          r={40}
          deg={deg}
          rot={rotInitial}
          key={index}
          portfolioGroup={portfolioGroup}
          showTeamMembers={this.props.showTeamMembers}
        />
      );
      rotInitial -= fullAreaDeg * projectCount;
    });

    return (
      <React.Fragment>
        <div className="portfolioExplorer">
          <h2>{title}</h2>

          <svg viewBox="-250 -250 500 500" preserveAspectRatio="xMinYMin meet">
            {oversight && (
              <PortfolioOversight
                portfolioTheme={this.props.portfolioTheme}
                oversight={oversight}
                portfoliooversightonclick={this.props.portfoliooversightonclick}
                showTeamMembers={this.props.showTeamMembers}
              />
            )}
            {projectsSVG}
            {areasSVG}
          </svg>
        </div>
      </React.Fragment>
    );
  }
}
