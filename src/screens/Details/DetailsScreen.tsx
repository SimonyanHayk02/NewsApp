import React, { useState } from 'react';
import { Linking, Alert } from 'react-native';
import { DetailsNavigationProp } from '../../types/navigationTypes';
import { NewsArticle } from '../../types/newsTypes';
import {
  Container,
  BackButton,
  BackButtonText,
  OpenBrowserButton,
  OpenBrowserButtonText,
  ArticleContainer,
  ArticleImage,
  ArticleContent,
  ArticleTitle,
  ArticleMeta,
  ArticleSource,
  ArticleAuthor,
  ArticleDate,
  ArticleDescription,
  ArticleContentText,
  Divider,
  NoImageContainer,
  NoImageText,
  ErrorContainer,
  ErrorIcon,
  ErrorTitle,
  ErrorMessage,
  RetryButton,
  RetryButtonText,
  FooterContainer,
} from './styled';

interface DetailsScreenProps {
  navigation: DetailsNavigationProp;
  route: {
    params: {
      article: NewsArticle;
    };
  };
}

const DetailsScreen: React.FC<DetailsScreenProps> = ({ navigation, route }) => {
  const { article } = route.params;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleOpenInBrowser = async () => {
    if (article.url) {
      try {
        setLoading(true);
        const supported = await Linking.canOpenURL(article.url);

        if (supported) {
          await Linking.openURL(article.url);
        } else {
          Alert.alert(
            'Cannot Open Link',
            'This link cannot be opened in your browser.',
            [{ text: 'OK' }],
          );
        }
      } catch (err) {
        Alert.alert('Error', 'Failed to open the link. Please try again.', [
          { text: 'OK' },
        ]);
      } finally {
        setLoading(false);
      }
    }
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return dateString;
    }
  };

  const truncateContent = (content: string | null) => {
    if (!content) return '';

    const cleanContent = content.replace(/\s*\[\+\d+\s*chars?\]\s*$/, '');

    if (cleanContent.length > 1000) {
      return cleanContent.substring(0, 1000) + '...';
    }

    return cleanContent;
  };

  if (error) {
    return (
      <ErrorContainer>
        <ErrorIcon>⚠️</ErrorIcon>
        <ErrorTitle>Something went wrong</ErrorTitle>
        <ErrorMessage>{error}</ErrorMessage>
        <RetryButton onPress={() => setError(null)}>
          <RetryButtonText>Try Again</RetryButtonText>
        </RetryButton>
      </ErrorContainer>
    );
  }

  return (
    <Container>
      <ArticleContainer>
        {article.urlToImage ? (
          <ArticleImage
            source={{ uri: article.urlToImage }}
            resizeMode="cover"
          />
        ) : (
          <NoImageContainer>
            <NoImageText>📰 No image available</NoImageText>
          </NoImageContainer>
        )}

        <ArticleContent>
          <ArticleTitle>{article.title}</ArticleTitle>

          <ArticleMeta>
            {article.source.name && (
              <ArticleSource>📰 {article.source.name}</ArticleSource>
            )}
            {article.author && (
              <ArticleAuthor>✍️ {article.author}</ArticleAuthor>
            )}
            {article.publishedAt && (
              <ArticleDate>📅 {formatDate(article.publishedAt)}</ArticleDate>
            )}
          </ArticleMeta>

          {article.description && (
            <>
              <ArticleDescription>{article.description}</ArticleDescription>
              <Divider />
            </>
          )}

          {article.content && (
            <ArticleContentText>
              {truncateContent(article.content)}
            </ArticleContentText>
          )}

          {!article.content && article.description && (
            <ArticleContentText>{article.description}</ArticleContentText>
          )}
        </ArticleContent>
      </ArticleContainer>
      <FooterContainer>
        <BackButton onPress={handleBackPress}>
          <BackButtonText>← Back</BackButtonText>
        </BackButton>

        {article.url && (
          <OpenBrowserButton onPress={handleOpenInBrowser} disabled={loading}>
            <OpenBrowserButtonText>
              {loading ? 'Opening...' : '🌐 Open in Browser'}
            </OpenBrowserButtonText>
          </OpenBrowserButton>
        )}
      </FooterContainer>
    </Container>
  );
};

export default DetailsScreen;
