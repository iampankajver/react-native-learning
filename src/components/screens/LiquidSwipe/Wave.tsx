import { FC, ReactElement } from 'react'
import React, { StyleSheet, View } from 'react-native'
import Animated, { clamp, Extrapolate, Extrapolation, interpolate, SharedValue, useAnimatedProps, useDerivedValue, withSpring } from 'react-native-reanimated'
import { Vector } from 'react-native-redash'
import { Slide } from './LiquidSwipe'
import MaskedView from '@react-native-community/masked-view'
import Svg, { Path } from 'react-native-svg'
import { screenHeight, screenWidth } from '../../../constants/index'
import { Side, WIDTH } from './Slider'


const AnimatedPath = Animated.createAnimatedComponent(Path)

export const MIN_LEDGE = 25
export const MARGIN_WIDTH = MIN_LEDGE + 50;

const vec2 = (x: number, y: number) => {
    "worklet";
    return { x, y };
};

const curve = (c1: Vector, c2: Vector, to: Vector) => {
    "worklet";
    return `C ${c1.x} ${c1.y} ${c2.x} ${c2.y} ${to.x} ${to.y}`;
};



export const Wave: FC<{ position: Vector<SharedValue<number>>, children: ReactElement, side: Side, isTransitioning: SharedValue<boolean> }> = ({ children, position, side, isTransitioning }) => {
    const R = useDerivedValue(() => {
        return Math.min(position.x.value - MIN_LEDGE, WIDTH / 2);
    });
    const ledge = useDerivedValue(() => {

        const minLedge = interpolate(
            position.x.value,
            [0, MIN_LEDGE],
            [0, MIN_LEDGE],
            Extrapolation.CLAMP
        );
        const baseLedge = minLedge + Math.max(0, position.x.value - MIN_LEDGE - R.value);
        return withSpring(isTransitioning.value ? position.x.value : baseLedge);
    });

    const animatedProps = useAnimatedProps(() => {
        const stepY = position.x.value - MIN_LEDGE
        const stepX = R.value / 2

        const C = stepY * 0.5522847498;

        const p1 = vec2(ledge.value, position.y.value - 2 * stepY)
        const p2 = vec2(p1.x + stepX, p1.y + stepY)
        const p3 = vec2(p2.x + stepX, p2.y + stepY)
        const p4 = vec2(p3.x - stepX, p3.y + stepY);
        const p5 = vec2(p4.x - stepX, p4.y + stepY);


        const c11 = vec2(p1.x, p1.y + C)
        const c12 = vec2(p2.x, p2.y)

        const c21 = vec2(p2.x, p2.y)
        const c22 = vec2(p3.x, p3.y - C)

        const c31 = vec2(p3.x, p3.y + C)
        const c32 = vec2(p4.x, p4.y)

        const c41 = vec2(p4.x, p4.y)
        const c42 = vec2(p5.x, p5.y - C)

        return {
            d: [
                'M 0 0',
                `H ${p1.x}`,
                `V ${p1.y}`,
                curve(c11, c12, p2),
                curve(c21, c22, p3),
                curve(c31, c32, p4),
                curve(c41, c42, p5),
                `V ${screenHeight}`,
                'H 0',
                'Z'
            ].join(' ')
        }
    })

    const maskedElement = <Svg style={[
        StyleSheet.absoluteFill,
        {
            transform: [{
                rotateY: side == Side.RIGHT ? '180deg' : '0deg'
            }]
        }
    ]}>
        <AnimatedPath
            fill={"black"}
            animatedProps={animatedProps}
        />
    </Svg>

    return <MaskedView style={StyleSheet.absoluteFill} maskElement={maskedElement}>
        {children}
    </MaskedView>
}