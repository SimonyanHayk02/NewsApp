import React, { useState, useRef, useCallback, useMemo } from 'react';
import {
  FlatList,
  RefreshControl,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { useNews } from '../../hooks/useNews';
import { NewsArticle } from '../../types/newsTypes';
import { HomeNavigationProp } from '../../types/navigationTypes';
import {
  Container,
  SearchContainer,
  SearchInput,
  SearchButton,
  SearchButtonText,
  ClearButton,
  ClearButtonText,
  ButtonRow,
  CategoryContainer,
  CategoryTitle,
  CategoryScrollView,
  CategoryButton,
  CategoryButtonText,
  LoadingContainer,
  LoadingSpinner,
  LoadingText,
  LoadingSubtext,
  ErrorContainer,
  ErrorIcon,
  ErrorTitle,
  ErrorMessage,
  ErrorActions,
  RetryButton,
  RetryButtonText,
  HomeButton,
  HomeButtonText,
  EmptyContainer,
  EmptyIcon,
  EmptyTitle,
  EmptyMessage,
  EmptyAction,
  EmptyActionText,
  ArticleContainer,
  ArticleImage,
  ArticleContent,
  ArticleTitle,
  ArticleMeta,
  ArticleSource,
  ArticleAuthor,
  ArticleDescription,
  ArticleDate,
  FooterText,
  FooterContainer,
  FooterLoadingContainer,
  FooterLoadingText,
} from './styled';
import SkeletonArticle from '../../components/SkeletonArticle';
import { CATEGORIES } from '../../constants/newsCategories';

SkeletonArticle.displayName = 'SkeletonArticle';

interface HomeScreenProps {
  navigation: HomeNavigationProp;
}

const HomeScreen: React.FC<HomeScreenProps> = React.memo(({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const flatListRef = useRef<FlatList>(null);

  const {
    articles,
    loading,
    error,
    hasMorePages,
    refresh,
    loadMoreArticles,
    searchArticles,
    fetchTopHeadlines,
    fetchByCategory,
  } = useNews();

  const scrollToTop = useCallback(() => {
    flatListRef.current?.scrollToOffset({ offset: 0, animated: true });
  }, []);

  const handleSearch = useCallback(async () => {
    if (searchQuery.trim()) {
      setIsSearching(true);
      setSelectedCategory(null);
      await searchArticles(searchQuery.trim());
      setTimeout(scrollToTop, 100);
    }
  }, [searchQuery, searchArticles, scrollToTop]);

  const handleClear = useCallback(async () => {
    setSearchQuery('');
    setIsSearching(false);
    setSelectedCategory(null);
    await fetchTopHeadlines();
    setTimeout(scrollToTop, 100);
  }, [fetchTopHeadlines, scrollToTop]);

  const handleCategoryPress = useCallback(
    async (categoryId: string) => {
      if (selectedCategory === categoryId) {
        setSelectedCategory(null);
        setSearchQuery('');
        setIsSearching(false);
        await fetchTopHeadlines();
        setTimeout(scrollToTop, 100);
      } else {
        setSelectedCategory(categoryId);
        setSearchQuery('');
        setIsSearching(false);
        await fetchByCategory(categoryId);
        setTimeout(scrollToTop, 100);
      }
    },
    [selectedCategory, fetchTopHeadlines, fetchByCategory, scrollToTop],
  );

  const handleArticlePress = useCallback(
    (article: NewsArticle) => {
      navigation.navigate('Details', { article });
    },
    [navigation],
  );

  const renderArticle = useCallback(
    ({ item }: { item: NewsArticle }) => (
      <TouchableOpacity onPress={() => handleArticlePress(item)}>
        <ArticleContainer>
          {item.urlToImage && (
            <ArticleImage
              source={{ uri: item.urlToImage }}
              resizeMode="cover"
            />
          )}
          <ArticleContent>
            <ArticleTitle>{item.title}</ArticleTitle>
            <ArticleMeta>
              <ArticleSource>{item.source.name}</ArticleSource>
              {item.author && <ArticleAuthor> • {item.author}</ArticleAuthor>}
            </ArticleMeta>
            <ArticleDescription numberOfLines={3}>
              {item.description}
            </ArticleDescription>
            <ArticleDate>
              {new Date(item.publishedAt).toLocaleDateString()}
            </ArticleDate>
          </ArticleContent>
        </ArticleContainer>
      </TouchableOpacity>
    ),
    [handleArticlePress],
  );

  const renderFooter = useCallback(() => {
    if (!hasMorePages) {
      return (
        <FooterContainer>
          <FooterText>You've reached the end of the news</FooterText>
        </FooterContainer>
      );
    }

    if (loading && articles.length > 0) {
      return (
        <FooterLoadingContainer>
          <ActivityIndicator size="small" color="#007AFF" />
          <FooterLoadingText>Loading more articles...</FooterLoadingText>
        </FooterLoadingContainer>
      );
    }

    return null;
  }, [hasMorePages, loading, articles.length]);

  const handleLoadMore = useCallback(() => {
    if (hasMorePages && !loading) {
      loadMoreArticles();
    }
  }, [hasMorePages, loading, loadMoreArticles]);

  const refreshControl = useMemo(
    () => (
      <RefreshControl
        refreshing={loading && articles.length === 0}
        onRefresh={refresh}
      />
    ),
    [loading, articles.length, refresh],
  );

  const keyExtractor = useCallback((item: NewsArticle) => item.url, []);

  const handleSearchInputChange = useCallback((text: string) => {
    setSearchQuery(text);
  }, []);

  const handleSearchSubmit = useCallback(() => {
    handleSearch();
  }, [handleSearch]);

  const renderCategoryButton = useCallback(
    (category: (typeof CATEGORIES)[number]) => (
      <CategoryButton
        key={category.id}
        isActive={selectedCategory === category.id}
        onPress={() => handleCategoryPress(category.id)}
      >
        <CategoryButtonText isActive={selectedCategory === category.id}>
          {category.emoji} {category.name}
        </CategoryButtonText>
      </CategoryButton>
    ),
    [selectedCategory, handleCategoryPress],
  );

  const emptyStateMessage = useMemo(() => {
    if (isSearching) {
      return `No results found for "${searchQuery}". Try different keywords or browse categories.`;
    }
    if (selectedCategory) {
      return `No articles available in ${selectedCategory} category right now.`;
    }
    return 'No news articles are currently available. Please try again later.';
  }, [isSearching, searchQuery, selectedCategory]);

  const emptyActionText = useMemo(() => {
    return isSearching ? 'Clear Search' : 'Refresh News';
  }, [isSearching]);

  const errorMessage = useMemo(() => {
    if (!error) return '';
    return error.includes('Failed to fetch')
      ? 'Unable to connect to the news service. Please check your internet connection and try again.'
      : error;
  }, [error]);

  if (loading && articles.length === 0) {
    return (
      <LoadingContainer>
        <LoadingSpinner>
          <ActivityIndicator size="large" color="#667eea" />
        </LoadingSpinner>
        <LoadingText>Loading latest news...</LoadingText>
        <LoadingSubtext>
          Please wait while we fetch the headlines
        </LoadingSubtext>
      </LoadingContainer>
    );
  }

  if (error) {
    return (
      <ErrorContainer>
        <ErrorIcon>⚠️</ErrorIcon>
        <ErrorTitle>Something went wrong</ErrorTitle>
        <ErrorMessage>{errorMessage}</ErrorMessage>
        <ErrorActions>
          <RetryButton onPress={refresh}>
            <RetryButtonText>Try Again</RetryButtonText>
          </RetryButton>
          <HomeButton onPress={handleClear}>
            <HomeButtonText>Go Home</HomeButtonText>
          </HomeButton>
        </ErrorActions>
      </ErrorContainer>
    );
  }

  if (!loading && articles.length === 0) {
    return (
      <EmptyContainer>
        <EmptyIcon>📰</EmptyIcon>
        <EmptyTitle>No articles found</EmptyTitle>
        <EmptyMessage>{emptyStateMessage}</EmptyMessage>
        <EmptyAction onPress={handleClear}>
          <EmptyActionText>{emptyActionText}</EmptyActionText>
        </EmptyAction>
      </EmptyContainer>
    );
  }

  return (
    <Container>
      <SearchContainer>
        <SearchInput
          placeholder="Search for news..."
          value={searchQuery}
          onChangeText={handleSearchInputChange}
          onSubmitEditing={handleSearchSubmit}
          returnKeyType="search"
        />
        <ButtonRow>
          <SearchButton onPress={handleSearch} disabled={!searchQuery.trim()}>
            <SearchButtonText>Search</SearchButtonText>
          </SearchButton>
          {isSearching && (
            <ClearButton onPress={handleClear}>
              <ClearButtonText>Clear</ClearButtonText>
            </ClearButton>
          )}
        </ButtonRow>
      </SearchContainer>

      <CategoryContainer>
        <CategoryTitle>Categories</CategoryTitle>
        <CategoryScrollView horizontal showsHorizontalScrollIndicator={false}>
          {CATEGORIES.map(renderCategoryButton)}
        </CategoryScrollView>
      </CategoryContainer>

      <FlatList
        ref={flatListRef}
        data={articles}
        renderItem={renderArticle}
        keyExtractor={keyExtractor}
        refreshControl={refreshControl}
        ListFooterComponent={renderFooter}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.1}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        windowSize={10}
        initialNumToRender={10}
      />
    </Container>
  );
});

HomeScreen.displayName = 'HomeScreen';

export default HomeScreen;
