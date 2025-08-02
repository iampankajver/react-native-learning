/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow strict-local
 */

import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import {
	StyleSheet,
} from 'react-native';
import { Provider as PaperProvider } from 'react-native-paper';
import RootNavigation from './router/rootNavigation';
import { QueryClientProvider, QueryClient } from 'react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';


const queryClient = new QueryClient();
const AppEntry = () => {
	return (
		<GestureHandlerRootView style={{ flex: 1 }}>
			<QueryClientProvider client={queryClient}>
				<PaperProvider>
					<NavigationContainer>
						<RootNavigation />
					</NavigationContainer>
				</PaperProvider>
			</QueryClientProvider>
		</GestureHandlerRootView>
	);
}


const styles = StyleSheet.create({
	sectionContainer: {
		marginTop: 32,
		paddingHorizontal: 24,
	},
	sectionTitle: {
		fontSize: 24,
		fontWeight: '600',
	},
	sectionDescription: {
		marginTop: 8,
		fontSize: 18,
		fontWeight: '400',
	},
	highlight: {
		fontWeight: '700',
	},
});

export default AppEntry;
