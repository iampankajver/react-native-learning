import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { enableScreens } from 'react-native-screens';
import ReactQuery from '../components/react-query/ReactQuery';
import InfiniteQuery from '../components/react-query/InfiniteQuery';
import MutationQuery from '../components/react-query/MutationQuery';
import ReAnimatedAnimations from '../components/reanimated/ReAnimatedAnimations';
import LayoutAnimations from '../components/reanimated/LayoutAnimation';
import ScrollExampleComponent from '../components/reanimated/ScrollAnimationEx';
import { createDrawerNavigator } from '@react-navigation/drawer';
import WorkletExample from '../components/reanimated/WorkletExample';
import PanGestureHandlerExample from '../components/reanimated/PanGestureHandlerExample';
import ScrollProAnimation from '../components/reanimated/ScrollProAnimation';
import PinGestureHandlerExample from '../components/reanimated/PinGestureHandlerExample';
import TapGestureHandlerExample from '../components/reanimated/TapGestureHandlerExample';
import ScrollViewPanGestureHandler from '../components/reanimated/ScrollViewPanGestureHandler';
import AnimatedClockExample from '../components/screens/AnimatedClockExample';
import PseudoMaze from '../components/screens/PseudoMaze';
import WordInSentance from '../components/screens/WordInSentance';
import AnimatedCarouselExample from '../components/screens/AnimatedCarousel';
import ScreenTransition from '../components/screens/ScreenTransition';
import AnimatedTabBar from '../components/screens/AnimatedTabBar';
import AdvancedFlatListCarousel from '../components/screens/AdvancedFlatListCarousel';
import LiquidSwipe from '../components/screens/LiquidSwipe/LiquidSwipe';


enableScreens();
const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

const DrawerNavigationComponent = () => {
	return (
		<Drawer.Navigator>
			<Drawer.Screen component={LiquidSwipe} name="LiquidSwipe" options={{ swipeEnabled: false }} />
			<Drawer.Screen component={AdvancedFlatListCarousel} name="AdvancedFlatListCarousel" />
			<Drawer.Screen component={AnimatedTabBar} name="AnimatedTabBar" />
			<Drawer.Screen component={ScreenTransition} name="ScreenTransition" />
			<Drawer.Screen component={AnimatedCarouselExample} name="AnimatedCarouselExample" />
			<Drawer.Screen component={WordInSentance} name="WordInSentance" />
			<Drawer.Screen component={PseudoMaze} name="PseudoMaze" />
			<Drawer.Screen component={AnimatedClockExample} name="AnimatedClockExample" />
			<Drawer.Screen
				component={ScrollViewPanGestureHandler}
				name="ScrollViewPanGestureHandler"
			/>
			<Drawer.Screen component={TapGestureHandlerExample} name="TapGestureHandlerExample" />
			<Drawer.Screen component={PinGestureHandlerExample} name="PinGestureHandlerExample" />
			<Drawer.Screen component={ScrollProAnimation} name="ScrollProAnimation" />
			<Drawer.Screen component={PanGestureHandlerExample} name="PanGestureHandlerExample" />
			<Drawer.Screen component={WorkletExample} name="WorkletExample" />
			<Drawer.Screen component={ScrollExampleComponent} name="ScrollExampleComponent" />
			<Drawer.Screen component={ReAnimatedAnimations} name="ReAnimated" />
			<Drawer.Screen component={LayoutAnimations} name="LayoutAnimation" />
			<Drawer.Screen component={MutationQuery} name="MutationQuery" />
			<Drawer.Screen component={InfiniteQuery} name="InfiniteQuery" />
			<Drawer.Screen component={ReactQuery} name="ReactQuery" />
		</Drawer.Navigator>
	);
};
const RootNavigation = () => {
	return <DrawerNavigationComponent />
}


export default RootNavigation
