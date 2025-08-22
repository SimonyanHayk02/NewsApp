import styled from 'styled-components/native';
import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';

export const Container = styled(ScrollView)`
  flex: 1;
  margin-top: 50px;
  background-color: #f5f5f5;
`;

export const FooterContainer = styled(View)`
  padding: 16px;
  flex-direction: row;
  align-items: center;
  margin-bottom: 10px;
  justify-content: space-between;
`;

export const BackButton = styled(TouchableOpacity)`
  background-color: #667eea;
  padding: 10px 16px;
  border-radius: 8px;
  flex-direction: row;
  align-items: center;
`;

export const BackButtonText = styled(Text)`
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  margin-left: 8px;
`;

export const OpenBrowserButton = styled(TouchableOpacity)`
  background-color: #34c759;
  padding: 10px 16px;
  border-radius: 8px;
  flex-direction: row;
  align-items: center;
`;

export const OpenBrowserButtonText = styled(Text)`
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  margin-left: 8px;
`;

export const ArticleContainer = styled(View)`
  background-color: #fff;
  margin: 16px;
  border-radius: 16px;
  overflow: hidden;
  shadow-color: #000;
  shadow-offset: 0px 4px;
  shadow-opacity: 0.1;
  shadow-radius: 8px;
  elevation: 5;
`;

export const ArticleImage = styled(Image)`
  width: 100%;
  height: 250px;
`;

export const ArticleContent = styled(View)`
  padding: 20px;
`;

export const ArticleTitle = styled(Text)`
  font-size: 24px;
  font-weight: bold;
  color: #333;
  line-height: 32px;
  margin-bottom: 16px;
`;

export const ArticleMeta = styled(View)`
  flex-direction: row;
  align-items: center;
  margin-bottom: 20px;
  flex-wrap: wrap;
  gap: 10px;
`;

export const ArticleSource = styled(Text)`
  font-size: 14px;
  color: #667eea;
  font-weight: 600;
  margin-right: 12px;
`;

export const ArticleAuthor = styled(Text)`
  font-size: 14px;
  color: #666;
  margin-right: 12px;
`;

export const ArticleDate = styled(Text)`
  font-size: 14px;
  color: #999;
  font-style: italic;
`;

export const ArticleDescription = styled(Text)`
  font-size: 16px;
  color: #555;
  line-height: 24px;
  margin-bottom: 20px;
`;

export const ArticleContentText = styled(Text)`
  font-size: 16px;
  color: #333;
  line-height: 24px;
  margin-bottom: 16px;
`;

export const Divider = styled(View)`
  height: 1px;
  background-color: #e0e0e0;
  margin: 20px 0;
`;

export const NoImageContainer = styled(View)`
  width: 100%;
  height: 200px;
  background-color: #f8f9fa;
  justify-content: center;
  align-items: center;
  border-bottom-width: 1px;
  border-bottom-color: #e0e0e0;
`;

export const NoImageText = styled(Text)`
  font-size: 16px;
  color: #999;
  text-align: center;
`;

export const LoadingContainer = styled(View)`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: #f5f5f5;
`;

export const LoadingSpinner = styled(View)`
  align-items: center;
  margin-bottom: 16px;
`;

export const LoadingText = styled(Text)`
  font-size: 16px;
  color: #666;
  text-align: center;
  margin-top: 12px;
`;

export const ErrorContainer = styled(View)`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: #f5f5f5;
  padding: 20px;
`;

export const ErrorIcon = styled(Text)`
  font-size: 48px;
  margin-bottom: 16px;
`;

export const ErrorTitle = styled(Text)`
  font-size: 20px;
  font-weight: bold;
  color: #ff3b30;
  text-align: center;
  margin-bottom: 8px;
`;

export const ErrorMessage = styled(Text)`
  font-size: 16px;
  color: #666;
  text-align: center;
  margin-bottom: 20px;
  line-height: 22px;
`;

export const RetryButton = styled(TouchableOpacity)`
  background-color: #667eea;
  padding: 12px 24px;
  border-radius: 8px;
  align-items: center;
`;

export const RetryButtonText = styled(Text)`
  color: #fff;
  font-size: 16px;
  font-weight: 600;
`;
