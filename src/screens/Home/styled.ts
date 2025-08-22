import styled from 'styled-components/native';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

export const Container = styled(View)`
  flex: 1;
  background-color: #f5f5f5;
  margin-top: 50px;
`;

export const HeaderBanner = styled(View)`
  background-color: #667eea;
  padding: 10px 16px;
  margin-bottom: 8px;
`;

export const BannerTitle = styled(Text)`
  font-size: 28px;
  font-weight: bold;
  color: #fff;
  margin-bottom: 8px;
`;

export const BannerSubtitle = styled(Text)`
  font-size: 16px;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 12px;
`;

export const SearchContainer = styled(View)`
  background-color: #fff;
  margin: 8px;
  padding: 16px;
  border-radius: 12px;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 4px;
  elevation: 3;
`;

export const SearchInput = styled(TextInput)`
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 12px 16px;
  font-size: 16px;
  margin-bottom: 12px;
  background-color: #f8f9fa;
`;

export const SearchButton = styled(TouchableOpacity)`
  background-color: #667eea;
  padding: 12px 24px;
  border-radius: 8px;
  align-items: center;
`;

export const SearchButtonText = styled(Text)`
  color: #fff;
  font-size: 16px;
  font-weight: 600;
`;

export const ClearButton = styled(TouchableOpacity)`
  background-color: #6c757d;
  padding: 12px 24px;
  border-radius: 8px;
  align-items: center;
  margin-left: 8px;
`;

export const ClearButtonText = styled(Text)`
  color: #fff;
  font-size: 16px;
  font-weight: 600;
`;

export const ButtonRow = styled(View)`
  flex-direction: row;
  justify-content: space-between;
`;

export const CategoryContainer = styled(View)`
  background-color: #fff;
  margin: 8px;
  padding: 16px;
  border-radius: 12px;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 4px;
  elevation: 3;
`;

export const CategoryTitle = styled(Text)`
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
`;

export const CategoryScrollView = styled(ScrollView)`
  flex-direction: row;
`;

export const CategoryButton = styled(TouchableOpacity)<{ isActive: boolean }>`
  background-color: ${props => (props.isActive ? '#667eea' : '#f8f9fa')};
  padding: 8px 16px;
  border-radius: 20px;
  margin-right: 8px;
  border: 1px solid ${props => (props.isActive ? '#667eea' : '#e0e0e0')};
`;

export const CategoryButtonText = styled(Text)<{ isActive: boolean }>`
  color: ${props => (props.isActive ? '#fff' : '#666')};
  font-size: 14px;
  font-weight: 500;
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

export const LoadingSubtext = styled(Text)`
  font-size: 14px;
  color: #999;
  text-align: center;
  margin-top: 8px;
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

export const ErrorActions = styled(View)`
  flex-direction: row;
  gap: 12px;
`;

export const RetryButton = styled(TouchableOpacity)`
  background-color: #007aff;
  padding: 12px 24px;
  border-radius: 8px;
  align-items: center;
`;

export const RetryButtonText = styled(Text)`
  color: #fff;
  font-size: 16px;
  font-weight: 600;
`;

export const HomeButton = styled(TouchableOpacity)`
  background-color: #34c759;
  padding: 12px 24px;
  border-radius: 8px;
  align-items: center;
`;

export const HomeButtonText = styled(Text)`
  color: #fff;
  font-size: 16px;
  font-weight: 600;
`;

export const EmptyContainer = styled(View)`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: #f5f5f5;
  padding: 20px;
`;

export const EmptyIcon = styled(Text)`
  font-size: 48px;
  margin-bottom: 16px;
`;

export const EmptyTitle = styled(Text)`
  font-size: 20px;
  font-weight: bold;
  color: #666;
  text-align: center;
  margin-bottom: 8px;
`;

export const EmptyMessage = styled(Text)`
  font-size: 16px;
  color: #999;
  text-align: center;
  margin-bottom: 20px;
  line-height: 22px;
`;

export const EmptyAction = styled(TouchableOpacity)`
  background-color: #667eea;
  padding: 12px 24px;
  border-radius: 8px;
  align-items: center;
`;

export const EmptyActionText = styled(Text)`
  color: #fff;
  font-size: 16px;
  font-weight: 600;
`;

export const BannerStats = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

export const StatItem = styled(View)`
  align-items: center;
`;

export const StatNumber = styled(Text)`
  font-size: 20px;
  font-weight: bold;
  color: #fff;
`;

export const StatLabel = styled(Text)`
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

export const CenterContainer = styled(View)`
  flex: 1;
  justify-content: center;
  align-items: center;
`;

export const Header = styled(Text)`
  font-size: 24px;
  font-weight: bold;
  padding: 16px;
  background-color: #fff;
  border-bottom-width: 1px;
  border-bottom-color: #e0e0e0;
`;

export const ArticleContainer = styled(View)`
  background-color: #fff;
  margin: 8px;
  border-radius: 12px;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 4px;
  elevation: 3;
  overflow: hidden;
`;

export const ArticleImage = styled.Image`
  width: 100%;
  height: 200px;
`;

export const ArticleContent = styled(View)`
  padding: 16px;
`;

export const ArticleTitle = styled(Text)`
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 8px;
  color: #333;
  line-height: 24px;
`;

export const ArticleMeta = styled(View)`
  flex-direction: row;
  align-items: center;
  margin-bottom: 8px;
`;

export const ArticleSource = styled(Text)`
  font-size: 12px;
  color: #007aff;
  font-weight: 600;
`;

export const ArticleAuthor = styled(Text)`
  font-size: 12px;
  color: #666;
`;

export const ArticleDescription = styled(Text)`
  font-size: 14px;
  color: #555;
  line-height: 20px;
  margin-bottom: 8px;
`;

export const ArticleDate = styled(Text)`
  font-size: 11px;
  color: #999;
  font-style: italic;
`;

export const ErrorText = styled(Text)`
  color: #ff3b30;
  font-size: 16px;
  text-align: center;
  margin-bottom: 16px;
`;

export const RetryText = styled(Text)`
  color: #007aff;
  font-size: 16px;
  text-decoration-line: underline;
`;

export const EmptyText = styled(Text)`
  text-align: center;
  color: #666;
  font-size: 16px;
  margin-top: 32px;
`;

export const FooterText = styled(Text)`
  color: #666;
  font-size: 14px;
  text-align: center;
`;

export const FooterContainer = styled(CenterContainer)`
  padding: 20px;
`;

export const FooterLoadingContainer = styled(CenterContainer)`
  padding: 20px;
`;

export const FooterLoadingText = styled(FooterText)`
  margin-top: 8px;
`;
