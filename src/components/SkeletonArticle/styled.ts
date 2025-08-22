import styled from 'styled-components/native';
import { View } from 'react-native';

export const SkeletonContainer = styled(View)`
  background-color: #fff;
  margin: 8px;
  border-radius: 12px;
  padding: 16px;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 4px;
  elevation: 3;
`;

export const SkeletonLine = styled(View)<{ width: string; height: number }>`
  background-color: #f0f0f0;
  border-radius: 4px;
  margin-bottom: 8px;
  width: ${props => props.width};
  height: ${props => props.height}px;
`;

export const SkeletonImage = styled(View)`
  background-color: #f0f0f0;
  width: 100%;
  height: 200px;
  border-radius: 8px;
  margin-bottom: 16px;
`;
