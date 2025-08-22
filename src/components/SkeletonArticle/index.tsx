import React from 'react';
import { SkeletonContainer, SkeletonImage, SkeletonLine } from './styled';

const SkeletonArticle = React.memo(() => (
  <SkeletonContainer>
    <SkeletonImage />
    <SkeletonLine width="100%" height={20} />
    <SkeletonLine width="60%" height={14} />
    <SkeletonLine width="80%" height={16} />
    <SkeletonLine width="40%" height={12} />
  </SkeletonContainer>
));

export default SkeletonArticle;
