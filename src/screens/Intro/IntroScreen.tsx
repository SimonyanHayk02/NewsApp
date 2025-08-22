import React, { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import { IntroNavigationProp } from '../../types/navigationTypes';
import { Container, AnimatedContainer } from './styled';
import NewsIcon from '../../assets/svg/NewsIcon';

interface IntroScreenProps {
  navigation: IntroNavigationProp;
}

const IntroScreen: React.FC<IntroScreenProps> = ({ navigation }) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(scale, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setTimeout(() => {
        navigation.navigate('Home');
      }, 1000);
    });
  }, [navigation, scale, opacity]);

  return (
    <Container>
      <Animated.View style={{ opacity, transform: [{ scale }] }}>
        <AnimatedContainer>
          <NewsIcon width={150} height={150} />
        </AnimatedContainer>
      </Animated.View>
    </Container>
  );
};

export default IntroScreen;
