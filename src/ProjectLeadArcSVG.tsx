import React from 'react';
import asSVGArc from './GenericArcSVG';
import { LEAD_ARC_WIDTH } from './teamBarSizing';

export function ProjectLeadArcSVG(props: any) {

    const {portfolioTheme, ...passThrough} = props;
    return (
        <path {...passThrough}
                fill="none"
                stroke={portfolioTheme.itemLead}
                strokeWidth={LEAD_ARC_WIDTH}/>
    );
}

export default asSVGArc(ProjectLeadArcSVG);