import { FC, ReactElement } from 'react'
import React, { StyleSheet, View } from 'react-native'
import Animated, { clamp, SharedValue, useAnimatedProps } from 'react-native-reanimated'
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



export const Wave: FC<{ position: Vector<SharedValue<number>>, children: ReactElement, side: Side }> = ({ children, position, side }) => {
    const animatedProps = useAnimatedProps(() => {
        const R = clamp(position.x.value, MARGIN_WIDTH - MIN_LEDGE, WIDTH)
        const stepX = R / 2
        const stepY = Math.max(position.x.value, MARGIN_WIDTH - MIN_LEDGE)

        const C = R * 0.5522847498;

        const p1 = vec2(position.x.value, position.y.value - 2 * stepY)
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