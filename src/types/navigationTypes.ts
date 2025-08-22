import { StackNavigationProp } from '@react-navigation/stack';
import { NewsArticle } from './newsTypes';

export type RootStackParamList = {
  Intro: undefined;
  Home: undefined;
  Details: { article: NewsArticle };
};

export type IntroNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Intro'
>;
export type HomeNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Home'
>;
export type DetailsNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Details'
>;
